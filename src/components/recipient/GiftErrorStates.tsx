"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CalendarX2, Lock, Sparkles, UserCheck } from "lucide-react";
import { LoviqueLogo, LoviqueMonogramSvg } from "@/components/brand/LoviqueLogo";
import { Button, LinkButton } from "@/components/ui/Primitives";
import { SatinBow } from "@/components/decorations/FloralElements";

export function GiftNotFoundScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-atelier-paper px-6 py-16 text-center">
      <div className="max-w-md rounded-[32px] border border-[#F0D7E1] bg-white p-9 shadow-lovique space-y-5">
        <div className="flex justify-center">
          <LoviqueMonogramSvg tone="dark" size={56} />
        </div>
        <h1 className="font-editorial text-3xl text-[#49343E]">
          This little world wasn&apos;t found
        </h1>
        <p className="text-sm leading-relaxed text-[#7B616E]">
          The gift link may have been mistyped, unpublished by its creator, or gently removed.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <LinkButton href="/" variant="primary" size="md">
            Visit LOVIQUE
          </LinkButton>
          <LinkButton href="/create" variant="outline" size="md">
            Create Your Own Gift
          </LinkButton>
        </div>
      </div>
    </div>
  );
}

export function GiftExpiredScreen({ recipientName }: { recipientName?: string }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-atelier-paper px-6 py-16 text-center">
      <div className="max-w-md rounded-[32px] border border-[#E9D6C2] bg-white p-9 shadow-lovique space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF1E8] text-[#A34F72]">
          <CalendarX2 className="h-6 w-6" />
        </div>
        <h1 className="font-editorial text-3xl text-[#49343E]">
          This keepsake has closed
        </h1>
        <p className="text-sm leading-relaxed text-[#7B616E]">
          {recipientName
            ? `The shared link created for ${recipientName} has reached its expiration date.`
            : "This shared LOVIQUE gift has reached the expiration date set by its creator."}
        </p>
        <div className="pt-2">
          <LinkButton href="/" variant="secondary" size="md">
            Return to LOVIQUE
          </LinkButton>
        </div>
      </div>
    </div>
  );
}

export function GiftLockScreen({
  slug,
  requiresPassword,
  requiresName,
  nameHint,
  onUnlocked,
}: {
  slug: string;
  requiresPassword: boolean;
  requiresName: boolean;
  nameHint?: string;
  onUnlocked: (giftPayload: unknown) => void;
}) {
  const [password, setPassword] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/gifts/slug/${encodeURIComponent(slug)}/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, recipientName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "That didn't quite match. Please try again.");
      } else if (data.gift) {
        onUnlocked(data.gift);
      }
    } catch {
      setError("Could not verify right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-atelier-paper px-5 py-16 text-center">
      <div className="w-full max-w-md rounded-[32px] border border-[#F0D7E1] bg-white p-8 sm:p-10 shadow-lovique-lg space-y-6">
        <div className="flex flex-col items-center gap-3">
          <SatinBow size={52} />
          <LoviqueLogo variant="wordmark" tone="dark" size="sm" />
        </div>

        <div className="space-y-2">
          <h1 className="font-editorial text-2xl sm:text-3xl text-[#49343E]">
            A Private Gift Awaits You
          </h1>
          <p className="text-sm text-[#7B616E]">
            The sender placed a gentle privacy seal on this surprise before it unfolds.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {requiresName && (
            <div>
              <label
                htmlFor="unlock-name"
                className="flex items-center gap-1.5 text-xs font-medium text-[#63364B]"
              >
                <UserCheck className="h-3.5 w-3.5 text-[#A34F72]" />
                Confirm Your Name
              </label>
              <input
                id="unlock-name"
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder={nameHint || "Enter your first name..."}
                className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
              />
            </div>
          )}

          {requiresPassword && (
            <div>
              <label
                htmlFor="unlock-pass"
                className="flex items-center gap-1.5 text-xs font-medium text-[#63364B]"
              >
                <Lock className="h-3.5 w-3.5 text-[#A34F72]" />
                Secret Passphrase
              </label>
              <input
                id="unlock-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter the secret word..."
                className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
              />
            </div>
          )}

          {error && (
            <p role="alert" className="rounded-xl bg-[#FFF0F5] px-3.5 py-2 text-xs text-[#8C2F52]">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full">
            <Sparkles className="h-4 w-4" />
            {submitting ? "Unlocking..." : "Unlock My Surprise"}
          </Button>
        </form>

        <p className="text-[11px] text-[#7B616E]">
          Want to craft your own?{" "}
          <Link href="/create" className="text-[#A34F72] underline">
            Visit the LOVIQUE Atelier
          </Link>
        </p>
      </div>
    </div>
  );
}
