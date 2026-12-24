"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Globe, Pause, Play, Shield, Users } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const heroSlides = [
  {
    image: "/Applicationsnew/unused%20banners/residential-security-fencing-solutions-uae-dubai.png",
    badge: "Residential & Commercial Fencing",
    title: "Fencing Supplier in Dubai for Security, Industrial & Commercial Projects",
    description:
      "SRK Fence supplies chain link, welded mesh, anti-climb, PVC, temporary and perimeter security fencing for UAE and GCC projects.",
  },
  {
    image: "/Applicationsnew/unused%20banners/eco-pvc-welded-pvc-coated-fence-uae-supplier.png",
    badge: "Industrial & Infrastructure Fencing",
    title: "Project-Ready Fencing for UAE and GCC Sites",
    description:
      "Get specification-led support for warehouses, oil and gas facilities, logistics centres, construction sites and boundary security requirements.",
  },
  {
    image: "/Applicationsnew/unused%20banners/home-back-yard-fencing-in-uae.png",
    badge: "Temporary & Site Fencing",
    title: "Fence Supply, Installation Guidance and Fast Quotes",
    description:
      "Share site location, fence height, running meters, coating, posts, gates and delivery scope for a practical project quotation.",
  },
];

const stats = [
  { icon: Shield, value: "1,200+", label: "Projects Supported" },
  { icon: Users, value: "30+", label: "Markets Served" },
  { icon: Globe, value: "24/7", label: "Quote Support" },
  { icon: Award, value: "4.9/5", label: "Client Rating" },
];

const Hero = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => {
      if (preference.matches) setPaused(true);
    };
    respectMotion();
    preference.addEventListener("change", respectMotion);
    return () => preference.removeEventListener("change", respectMotion);
  }, []);

  useEffect(() => {
    if (!api || paused || hovered) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 7500);
    return () => window.clearInterval(interval);
  }, [api, paused, hovered]);

  const chooseSlide = (index: number) => {
    setPaused(true);
    api?.scrollTo(index);
  };

  return (
    <section className="w-full overflow-hidden bg-white" aria-label="SRK Fence solutions">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } }}
        aria-label="Featured fencing solutions"
        className="w-full"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={(event) => {
          if (!(event.target as HTMLElement).closest("[data-slideshow-toggle]")) setPaused(true);
        }}
      >
        <CarouselContent className="ml-0 items-stretch" aria-live="off" onPointerDown={() => setPaused(true)}>
          {heroSlides.map((slide, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <CarouselItem
                key={slide.image}
                className="flex min-w-0 flex-col pl-0"
                aria-label={`${index + 1} of ${heroSlides.length}: ${slide.badge}`}
                aria-hidden={current !== index}
              >
                {/* Keep the complete original banner, including its embedded logo and copy. */}
                <div className="relative aspect-[1856/576] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={slide.image}
                    alt={slide.badge + " by SRK Fence"}
                    width={1856}
                    height={576}
                    className="block h-full w-full select-none object-contain"
                    sizes="100vw"
                    priority={index === 0}
                    quality={90}
                    draggable={false}
                  />
                </div>
                <div className="flex flex-1 items-center border-t-4 border-primary bg-gradient-to-r from-[#fff7f7] via-white to-white">
                  <div className="mx-auto grid w-full max-w-7xl items-center gap-4 px-4 py-5 sm:px-6 sm:py-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10 lg:px-8">
                    <div className="min-w-0">
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary sm:text-xs">
                        {slide.badge}
                      </p>
                      <Heading className="break-words text-2xl font-extrabold leading-[1.13] tracking-tight text-foreground sm:text-3xl lg:text-[clamp(2rem,3.1vw,3rem)]">
                        {slide.title}
                      </Heading>
                    </div>
                    <div className="min-w-0">
                      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {slide.description}
                      </p>
                      <div className="mt-4 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">
                        <Link
                          href="/contact"
                          tabIndex={current === index ? 0 : -1}
                          className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm"
                        >
                          Request a Quote <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                        <Link
                          href="/products"
                          tabIndex={current === index ? 0 : -1}
                          className="inline-flex min-h-11 min-w-0 items-center justify-center rounded-lg border border-border bg-white px-3 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-foreground transition hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm"
                        >
                          View Products
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <div className="flex items-center justify-center gap-1 border-b border-border bg-white px-4 py-1.5 sm:gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            disabled={!api}
            onClick={() => { setPaused(true); api?.scrollPrev(); }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          {heroSlides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              aria-label={`Show slide ${index + 1}: ${slide.badge}`}
              aria-current={current === index ? "true" : undefined}
              disabled={!api}
              onClick={() => chooseSlide(index)}
              className="flex h-11 min-w-11 items-center justify-center rounded-full px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
            >
              <span aria-hidden="true" className={`h-2.5 rounded-full transition-all motion-reduce:transition-none ${current === index ? "w-7 bg-primary" : "w-2.5 bg-neutral-300"}`} />
            </button>
          ))}
          <button
            type="button"
            aria-label="Next slide"
            disabled={!api}
            onClick={() => { setPaused(true); api?.scrollNext(); }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            data-slideshow-toggle
            aria-label={paused ? "Play automatic slideshow" : "Pause automatic slideshow"}
            onClick={() => setPaused(value => !value)}
            disabled={!api}
            className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </Carousel>

      <section className="border-y border-border/60 bg-white/80 py-5 backdrop-blur-sm">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-2xl border border-border bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xl font-extrabold text-foreground">{stat.value}</div>
                      <div className="text-xs font-medium text-muted-foreground sm:text-sm">{stat.label}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Hero;
