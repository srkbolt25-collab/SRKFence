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
    key: "residential",
    image: "/hero/residential.webp",
    alt: "Welded mesh perimeter fencing at a residential property",
    badge: "Residential & Commercial",
    title: "Fencing Supplier in Dubai for UAE & GCC Projects",
    description:
      "Welded mesh, chain link and perimeter security fencing for residential, industrial and commercial projects across the UAE and Saudi Arabia.",
    position: "object-[48%_center]",
  },
  {
    key: "industrial",
    image: "/hero/industrial.webp",
    alt: "Industrial perimeter fencing for warehouses and energy facilities",
    badge: "Industrial & Infrastructure",
    title: "Project-Ready Fencing for Industrial Sites",
    description:
      "Explore fencing for warehouses, logistics centres, oil and gas facilities and infrastructure requirements.",
    position: "object-center",
  },
  {
    key: "security",
    image: "/hero/security.webp",
    alt: "High-security perimeter fencing at an industrial facility and regional boundary",
    badge: "High-Security Perimeters",
    title: "Secure Critical Facilities and Boundaries",
    description:
      "Perimeter fencing solutions for industrial assets, utilities and large-scale boundary security projects.",
    position: "object-center",
  },
  {
    key: "chainlink",
    image: "/hero/chainlink.webp",
    alt: "Chain link mesh fencing at a landscaped residential property",
    badge: "Chain Link Fencing",
    title: "Practical Chain Link Fencing Solutions",
    description:
      "Secure clear boundaries for residential properties, commercial premises and other site applications.",
    position: "object-[57%_center]",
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
                {/* Mobile DOM order: heading and description, image, then actions.
                    On desktop the same artwork becomes the background behind the left copy. */}
                <div className="relative isolate flex flex-1 flex-col overflow-hidden bg-white lg:min-h-[clamp(385px,33vw,560px)] lg:justify-center lg:bg-[#151d29]">
                  <div className="relative z-10 flex-1 lg:flex-none">
                    <div className="mx-auto w-full max-w-7xl px-5 pb-5 pt-6 sm:px-7 sm:pt-7 lg:px-8 lg:pb-0 lg:pt-11">
                      <div className="min-w-0 lg:w-[55%] lg:max-w-[630px] lg:pr-5">
                        <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs lg:mb-4 lg:text-white">
                          <span className="h-2 w-2 shrink-0 rounded-[2px] bg-primary lg:bg-[#ee3b46]" aria-hidden="true" />
                          {slide.badge}
                        </p>
                        <Heading className="break-words text-[1.7rem] font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[clamp(2rem,3.72vw,3.5rem)] lg:leading-[1.055] lg:text-white">
                          {slide.title}
                        </Heading>
                        <p className="mt-3 max-w-[510px] text-[15px] leading-relaxed text-muted-foreground sm:text-base lg:mt-5 lg:text-[clamp(1rem,1.38vw,1.18rem)] lg:text-white/95">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className={`relative aspect-video w-full shrink-0 overflow-hidden bg-neutral-100 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:bg-transparent ${slide.key === "residential" ? "lg:w-full" : "lg:w-[79%]"}`}>
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      className={`select-none object-cover ${slide.position} lg:object-center`}
                      sizes={slide.key === "residential" ? "100vw" : "(min-width: 1024px) 79vw, 100vw"}
                      priority={index === 0}
                      quality={86}
                      draggable={false}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
                    style={{
                      background: slide.key === "residential"
                        ? "linear-gradient(90deg,#101822f5 0%,#111a25e8 24%,#111a25bc 39%,#111a255c 55%,#111a250f 74%,transparent 100%)"
                        : "linear-gradient(90deg,#151d29 0%,#151d29 21%,#151d29e6 30%,#151d298c 48%,#151d291a 72%,transparent 100%)",
                    }}
                  />
                  <div className="relative z-10 bg-white lg:bg-transparent">
                    <div className="mx-auto w-full max-w-7xl px-5 py-4 sm:px-7 sm:py-5 lg:px-8 lg:pb-11 lg:pt-6">
                      <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">
                        <Link
                          href="/contact"
                          tabIndex={current === index ? 0 : -1}
                          className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-center text-xs font-bold text-white transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm"
                        >
                          Request a Quote <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                        <Link
                          href="/products"
                          tabIndex={current === index ? 0 : -1}
                          className="inline-flex min-h-11 min-w-0 items-center justify-center rounded-lg border border-border bg-white px-3 py-2.5 text-center text-xs font-bold text-foreground transition hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm"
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
        <div className="flex items-center justify-center gap-0.5 border-b border-border bg-white px-2 py-1.5 sm:gap-2 sm:px-4">
          <button
            type="button"
            aria-label="Previous slide"
            disabled={!api}
            onClick={() => { setPaused(true); api?.scrollPrev(); }}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11 text-foreground transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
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
              className="flex h-10 w-9 min-w-9 shrink-0 items-center justify-center rounded-full px-1 sm:h-11 sm:w-11 sm:min-w-11 sm:px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
            >
              <span aria-hidden="true" className={`h-2.5 rounded-full transition-all motion-reduce:transition-none ${current === index ? "w-7 bg-primary" : "w-2.5 bg-neutral-300"}`} />
            </button>
          ))}
          <button
            type="button"
            aria-label="Next slide"
            disabled={!api}
            onClick={() => { setPaused(true); api?.scrollNext(); }}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11 text-foreground transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            data-slideshow-toggle
            aria-label={paused ? "Play automatic slideshow" : "Pause automatic slideshow"}
            onClick={() => setPaused(value => !value)}
            disabled={!api}
            className="ml-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11 border border-border text-foreground transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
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
