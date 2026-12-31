'use client';

import { Mail, Phone } from "lucide-react";

const TopBar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-9 bg-[#A02222] text-white shadow-sm">
      <div className="container mx-auto flex h-full items-center justify-between gap-2 px-3 text-xs font-semibold sm:justify-end sm:gap-10 sm:px-4 sm:text-sm">
        <a
          href="tel:+971586600183"
          aria-label="Call SRK Fence now at +971 58 660 0183"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-[#A02222] transition-opacity hover:opacity-90 sm:rounded-none sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:text-white"
        >
          <Phone className="h-4 w-4" />
          <span className="sm:hidden">Call Now</span>
          <span className="hidden sm:inline">+971 58 660 0183</span>
        </a>
        <a
          href="mailto:sales@srkmetals.com"
          className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap text-[11px] transition-opacity hover:opacity-90 sm:gap-2 sm:text-sm"
        >
          <Mail className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span>sales@srkmetals.com</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;
