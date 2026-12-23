#!/usr/bin/env python3
"""Read-only check of raw HTML, sitemap and schema. Does NOT establish Google index status."""
import argparse
import csv
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from xml.etree import ElementTree as ET

CANONICAL_ORIGIN = "https://www.srkfencing.com"

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.links, self.canonicals, self.robots, self.schemas, self.headings = [], [], [], [], []
        self.title, self.description = "", ""
        self.capture, self.parts = None, []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonicals.append(a.get("href", ""))
        elif tag == "meta" and a.get("name", "").lower() in {"robots", "googlebot"}:
            self.robots.append(a.get("content", ""))
        elif tag == "meta" and a.get("name", "").lower() == "description":
            self.description = a.get("content", "")
        elif tag == "script" and a.get("type") == "application/ld+json":
            self.capture, self.parts = "schema", []
        elif tag in {"title", "h1"}:
            self.capture, self.parts = tag, []

    def handle_data(self, data):
        if self.capture:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if self.capture == "schema" and tag == "script":
            try:
                self.schemas.append(json.loads("".join(self.parts)))
            except ValueError:
                pass
            self.capture = None
        elif self.capture == tag:
            val = "".join(self.parts).strip()
            if tag == "title":
                self.title = val
            elif tag == "h1":
                self.headings.append(val)
            self.capture = None

def request(url):
    req = Request(url, headers={"User-Agent": "SRK-Blog-SEO-Validation/1.0", "Accept": "*/*"})
    try:
        with urlopen(req, timeout=45) as res:
            return res.status, res.read().decode("utf-8", "replace")
    except HTTPError as err:
        return err.code, err.read().decode("utf-8", "replace")

def path(url):
    return urlsplit(url).path.rstrip("/")

def list_paths(links, origin):
    paths = set()
    for link in links:
        full = urlsplit(urljoin(origin, link))
        if full.netloc in {urlsplit(origin).netloc, urlsplit(CANONICAL_ORIGIN).netloc}:
            p = full.path.rstrip("/")
            if p.startswith("/blog/"):
                paths.add(p)
    return paths

def run():
    ap = argparse.ArgumentParser()
    ap.add_argument("origin", nargs="?", default=CANONICAL_ORIGIN, help="Site or preview localhost origin")
    ap.add_argument("--csv", default="blog-seo-audit.csv")
    ap.add_argument("--workers", type=int, default=3)
    ap.add_argument("--expect-count", type=int)
    args = ap.parse_args()
    origin = args.origin.rstrip("/")
    list_status, html = request(origin + "/blog")
    listing = Page(html)
    sitemap_status, xml = request(origin + "/sitemap.xml")
    if list_status != 200 or sitemap_status != 200:
        sys.exit(f"FAIL: listing HTTP {list_status}, sitemap HTTP {sitemap_status}")
    sitemap_urls = [e.text or "" for e in ET.fromstring(xml).iter() if e.tag.endswith("}loc") or e.tag == "loc"]
    sitemap = {path(u) for u in sitemap_urls if path(u).startswith("/blog/")}
    links = list_paths(listing.links, origin)
    schema_urls = set()
    for item in listing.schemas:
        if isinstance(item, dict) and item.get("@type") == "ItemList":
            for elem in item.get("itemListElement", []):
                if isinstance(elem, dict):
                    url = elem.get("url") or elem.get("item")
                    if isinstance(url, str) and path(url).startswith("/blog/"):
                        schema_urls.add(path(url))
    print(f"Listing: {len(links)}; sitemap: {len(sitemap)}; ItemList schema: {len(schema_urls)}")
    print("Missing in sitemap:", sorted(links - sitemap))
    print("Missing in listing:", sorted(sitemap - links))
    print("Missing in ItemList:", sorted(links - schema_urls))
    noindex = lambda p: any("noindex" in value.lower() for value in p.robots)

    def check(p):
        try:
            status, body = request(origin + p)
            parsed = Page(body)
            url = CANONICAL_ORIGIN + p
            postings = [s for s in parsed.schemas if isinstance(s, dict) and s.get("@type") == "BlogPosting"]
            breadcrumbs = any(isinstance(s, dict) and s.get("@type") == "BreadcrumbList" for s in parsed.schemas)
            article = next((s for s in postings if s.get("url") == url), None)
            schema_ok = bool(article and article.get("headline") in parsed.headings and
                             article.get("mainEntityOfPage", {}).get("@id") == url and
                             article.get("image") and article.get("author") and article.get("publisher"))
            return {"url": url, "http": status, "raw_html_link": p in links, "sitemap": p in sitemap,
                    "itemlist": p in schema_urls, "canonical": " | ".join(parsed.canonicals),
                    "canonical_ok": parsed.canonicals == [url], "indexable": not noindex(parsed),
                    "title_ok": bool(parsed.title and "not found" not in parsed.title.lower()),
                    "description_ok": bool(parsed.description), "h1_ok": bool(parsed.headings),
                    "article_schema_ok": schema_ok, "breadcrumb_ok": breadcrumbs,
                    "google_index_status": "Not verified — Google Search Console required", "error": ""}
        except Exception as e:
            return {"url": CANONICAL_ORIGIN + p, "error": str(e)}

    results = list(ThreadPoolExecutor(max_workers=args.workers).map(check, sorted(links | sitemap)))
    fields = ["url", "http", "raw_html_link", "sitemap", "itemlist", "canonical", "canonical_ok",
              "indexable", "title_ok", "description_ok", "h1_ok", "article_schema_ok", "breadcrumb_ok",
              "google_index_status", "error"]
    with open(args.csv, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(results)
    failures = [r for r in results if r.get("http") != 200 or not all(r.get(k) is True for k in [
        "raw_html_link", "sitemap", "itemlist", "canonical_ok", "indexable", "title_ok",
        "description_ok", "h1_ok", "article_schema_ok", "breadcrumb_ok"])]
    missing_status, missing_html = request(origin + "/blog/this-url-should-not-exist-seo-validation")
    draft_404 = missing_status == 404 and noindex(Page(missing_html))
    print("Missing URL:", missing_status, "noindex:", noindex(Page(missing_html)))
    print("Failed article checks:", len(failures))
    print("CSV:", args.csv)
    print("Actual Google index status must be checked in Search Console.")
    if args.expect_count is not None and len(results) != args.expect_count:
        print("Expected count mismatch:", args.expect_count)
        return 1
    return int(bool(failures or not draft_404 or links != sitemap or links != schema_urls or not links))

if __name__ == "__main__":
    sys.exit(run())
