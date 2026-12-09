"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { LoviqueLogo } from "@/components/brand/LoviqueLogo";
import { LinkButton } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#experiences", label: "Experiences" },
  { href: "/#bouquets", label: "Bouquets" },
  { href: "/#memories", label: "Memories" },
  { href: "/demo", label: "Live Demo" },
  { href: "/dashboard", label: "My Gifts" },
];

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F0D7E1]/80 bg-[#FFF9F4]/90 backdrop-blur-md">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8",
          compact ? "h-16" : "h-20"
        )}
      >
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72] rounded-lg"
          aria-label="LOVIQUE Home"
        >
          <LoviqueLogo variant="lockup" tone="dark" size={compact ? "sm" : "md"} />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#63364B]/85 transition-colors hover:text-[#A34F72] whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LinkButton href="/create" variant="primary" size="sm">
            <Sparkles className="h-3.5 w-3.5" />
            Create a Gift
          </LinkButton>
        </div>

        <button
          type="button"
          className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#EED2DE] bg-white p-2 text-[#63364B] hover:bg-[#FCE8EF]/60"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#F0D7E1] bg-[#FFF9F4] px-5 pb-6 pt-4 shadow-lovique">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-3 py-2.5 text-sm font-medium text-[#63364B] hover:bg-[#FCE8EF]/70"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <LinkButton href="/create" variant="primary" size="md" className="w-full">
                <Sparkles className="h-4 w-4" />
                Create Something Magical
              </LinkButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
