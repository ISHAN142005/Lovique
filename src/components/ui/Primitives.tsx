import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "champagne";
type ButtonSize = "sm" | "md" | "lg";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-[#63364B] text-[#FFF9F4] hover:bg-[#7A425C] active:scale-[0.99] shadow-[0_12px_28px_-12px_rgba(99,54,75,0.55)] border border-[#63364B]",
  secondary:
    "bg-[#FCE8EF] text-[#63364B] hover:bg-[#F5C6D8]/70 active:scale-[0.99] border border-[#F0D1DE]",
  outline:
    "bg-white/80 text-[#63364B] hover:bg-[#FCE8EF]/60 active:scale-[0.99] border border-[#E6CAD6]",
  ghost:
    "bg-transparent text-[#63364B] hover:bg-[#FCE8EF]/60 border border-transparent",
  champagne:
    "bg-[#FFF1E8] text-[#63364B] hover:bg-[#E9D6C2]/60 active:scale-[0.99] border border-[#E9D6C2]",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs font-medium rounded-full gap-1.5",
  md: "px-6 py-3 text-sm font-medium rounded-full gap-2",
  lg: "px-8 py-3.5 text-sm sm:text-base font-medium rounded-full gap-2.5",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F4] disabled:opacity-50 disabled:pointer-events-none",
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F4]",
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className
      )}
    >
      {children}
    </Link>
  );
}

export function PillBadge({
  children,
  variant = "blush",
  className,
}: {
  children: React.ReactNode;
  variant?: "blush" | "champagne" | "lavender" | "berry";
  className?: string;
}) {
  const styles = {
    blush: "bg-[#FCE8EF] text-[#A34F72] border-[#F3D1DF]",
    champagne: "bg-[#FFF1E8] text-[#7D5844] border-[#E9D6C2]",
    lavender: "bg-[#EFE7FA] text-[#6B4A82] border-[#DFD1F4]",
    berry: "bg-[#63364B] text-[#FFF9F4] border-[#63364B]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function EditorialCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] bg-white/95 border border-[#F0D7E1]/90 shadow-lovique transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <PillBadge variant="blush" className="mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A34F72]" />
        {eyebrow}
      </PillBadge>
      <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] tracking-[-0.01em] text-[#49343E]">
        {title}{" "}
        {accentWord && (
          <span className="font-brand italic font-normal text-[#A34F72]">{accentWord}</span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#7B616E]">
          {description}
        </p>
      )}
    </div>
  );
}
