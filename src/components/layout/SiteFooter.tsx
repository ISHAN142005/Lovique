import React from "react";
import Link from "next/link";
import { Heart, Lock, Sparkles } from "lucide-react";
import { LoviqueLogo, LoviqueMonogramSvg } from "@/components/brand/LoviqueLogo";
import { BRAND_CONFIG } from "@/config/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#EED2DE] bg-[#63364B] text-[#FFF9F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <LoviqueLogo variant="lockup" tone="light" size="md" showTagline />
            <p className="max-w-md text-sm leading-relaxed text-[#F5C6D8]/90">
              {BRAND_CONFIG.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#E9D6C2]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D6C2]/30 px-3 py-1">
                <Lock className="h-3.5 w-3.5" /> Private by default
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D6C2]/30 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" /> No coding required
              </span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9D6C2]">
              Atelier
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F4]/85">
              <li>
                <Link href="/create" className="hover:text-[#F5C6D8] transition-colors">
                  Gift Creation Studio
                </Link>
              </li>
              <li>
                <Link href="/demo" className="hover:text-[#F5C6D8] transition-colors">
                  Experience Live Demo
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#F5C6D8] transition-colors">
                  Creator Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#bouquets" className="hover:text-[#F5C6D8] transition-colors">
                  Bouquet Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9D6C2]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F4]/85">
              <li>
                <Link href="/#how-it-works" className="hover:text-[#F5C6D8] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#experiences" className="hover:text-[#F5C6D8] transition-colors">
                  Gifting Modules
                </Link>
              </li>
              <li>
                <Link href="/#memories" className="hover:text-[#F5C6D8] transition-colors">
                  Memory Keepsakes
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#F5C6D8] transition-colors">
                  Questions & Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-6">
            <div className="flex items-center gap-4 rounded-3xl border border-[#E9D6C2]/25 bg-white/5 p-4">
              <LoviqueMonogramSvg tone="light" size={48} />
              <div>
                <p className="font-brand text-sm tracking-[0.18em] uppercase text-[#FFF9F4]">
                  LOVIQUE MAISON
                </p>
                <p className="text-xs text-[#F5C6D8]/85 mt-0.5">
                  Digital Keepsake Boutique
                </p>
              </div>
            </div>
            <p className="text-xs text-[#E9D6C2]/80">
              {BRAND_CONFIG.social.handle}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#FFF9F4]/15 pt-8 text-xs text-[#F5C6D8]/80">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="h-3.5 w-3.5 fill-[#F5C6D8] text-[#F5C6D8]" /> for unforgettable moments.
          </p>
        </div>
      </div>
    </footer>
  );
}
