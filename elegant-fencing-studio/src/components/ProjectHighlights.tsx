'use client';

import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, ShieldCheck, Layers } from 'lucide-react';
import heroFence from "@/assets/hero-fence.jpg";
import metalFence from "@/assets/metal-fence.jpg";
import vinylFence from "@/assets/vinyl-fence.jpg";

const projects: Array<{
  id: number;
  title: string;
  category: string;
  description: string;
  image: string | StaticImageData;
  icon: typeof ShieldCheck;
  location: string;
}> = [
  {
    id: 1,
    title: "Data Center Security Fencing",
    category: "Security Fencing",
    description: "Anti-climb and welded mesh perimeter fencing for a data center facility with secure gate and monitoring-ready layouts.",
    image: heroFence,
    icon: ShieldCheck,
    location: "Dubai, UAE",
  },
  {
    id: 2,
    title: "Warehouse Perimeter Protection",
    category: "Welded Mesh Fencing",
    description: "Large-scale welded mesh and chain link fencing support for a logistics and warehouse perimeter.",
    image: metalFence,
    icon: Building2,
    location: "Sharjah, UAE",
  },
  {
    id: 3,
    title: "Commercial Property Fence",
    category: "Steel and PVC Fencing",
    description: "Commercial fencing with steel posts, coated mesh and controlled access for a GCC property boundary.",
    image: vinylFence,
    icon: Layers,
    location: "Doha, Qatar",
  },
];

const ProjectHighlights = () => {
  return (
    <section className="bg-gradient-to-b from-background to-muted/30 pt-6 pb-24 lg:pt-8 lg:pb-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(356_70%_40%/_0.05)_0%,transparent_50%)]" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative max-w-7xl">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-sm font-bold text-primary uppercase tracking-[0.2em]">Project Highlights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
            Our Recent Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Security fencing, warehouse fencing, commercial fencing and perimeter protection examples for UAE and GCC projects
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-float transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-40 overflow-hidden sm:h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute left-2 top-2 sm:left-4 sm:top-4">
                    <div className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 backdrop-blur-sm border border-white/20 sm:gap-2 sm:px-4 sm:py-2">
                      <Icon className="h-4 w-4 text-white" />
                      <span className="text-xs font-bold uppercase tracking-wide text-white">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
                    <h3 className="mb-1 text-base font-extrabold text-white drop-shadow-lg sm:mb-2 sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="flex items-center gap-1 text-xs text-white/90 sm:gap-2 sm:text-sm">
                      <span className="h-1 w-1 rounded-full bg-white/60" />
                      {project.location}
                    </p>
                  </div>
                </div>
                <div className="p-3 sm:p-6">
                  <p className="mb-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:mb-4 sm:text-sm">
                    {project.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-primary font-semibold text-sm hover:gap-2 transition-all duration-300 group/link"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#c5162a] to-[#e63946] px-8 py-4 text-base font-bold uppercase tracking-wide text-white shadow-glow transition-all duration-300 hover:shadow-hover hover:scale-105"
          >
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectHighlights;
