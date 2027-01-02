'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const categoryLinks = [
  {
    label: 'Welded Mesh Fence',
    href: '/products/welded-mesh-fence',
    description: 'UAE-made GI, MS and PVC-coated welded mesh in 2D and 3D fence options.',
    image: '/applicartion/industrial-fencing-solutions-uae-ksa-qatar.webp',
  },
  {
    label: 'Chain Link Fence',
    href: '/products/chain-link-fence',
    description: 'PVC-coated and hot-dip galvanized chain link for borders and perimeters.',
    image: '/applicartion/heavy-duty-chain-link-fence-gcc-supplier.webp',
  },
  {
    label: 'PPGI & GI Perimeter Fence',
    href: '/products/ppgi-gi-perimeter-fence-system',
    description: 'Project-specified prepainted galvanized and galvanized steel fence panels.',
    image: '/applicartion/perimeter-security-fencing-system-gcc.webp',
  },
  {
    label: 'ECO PVC Fence for Construction Sites',
    href: '/products/eco-pvc-hoarding-fence',
    description: 'ECO PVC site fencing and hoarding for construction boundaries and screening.',
    image: '/applicartion/eco-pvc-coated-fence-uae-supplier.webp',
  },
];

const QuickLinks = () => {
  return (
    <section className="relative overflow-hidden bg-background py-12 lg:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Quick Links</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-foreground sm:text-4xl">Explore Our Products</h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground">Quick access to our main product categories</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categoryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-hover"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                <Image
                  src={link.image}
                  alt={link.label}
                  fill
                  className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <div className="border-t border-border p-3 sm:p-5">
                <h3 className="mb-2 text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-xl">
                  {link.label}
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-muted-foreground sm:mb-4 sm:min-h-[44px] sm:text-sm">
                  {link.description}
                </p>
                <div className="flex items-center text-xs font-bold text-primary sm:text-sm">
                  <span>View Products</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
