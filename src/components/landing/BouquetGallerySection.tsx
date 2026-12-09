"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EditorialCard, LinkButton, SectionHeading } from "@/components/ui/Primitives";

interface BouquetPresetPreview {
  id: string;
  name: string;
  subtitle: string;
  stems: string;
  wrapColor: string;
  ribbonColor: string;
  petalColors: [string, string, string];
  backdrop: string;
}

const CURATED_BOUQUETS: BouquetPresetPreview[] = [
  {
    id: "blush-atelier",
    name: "The Blush Atelier",
    subtitle: "Blush roses, ivory peonies & eucalyptus",
    stems: "12 stems · Blush silk wrap",
    wrapColor: "#FCE8EF",
    ribbonColor: "#A34F72",
    petalColors: ["#F8C8DC", "#EFA7C5", "#FFF5EC"],
    backdrop: "from-[#FFF9F4] to-[#FCE8EF]/70",
  },
  {
    id: "golden-meadow",
    name: "Sunlit Meadow",
    subtitle: "Warm sunflowers, cream tulips & daisies",
    stems: "10 stems · Warm kraft linen",
    wrapColor: "#F6E7D4",
    ribbonColor: "#C47D4E",
    petalColors: ["#F5C563", "#FFF3DC", "#F5B8C8"],
    backdrop: "from-[#FFFDF8] to-[#FFF1E8]",
  },
  {
    id: "lavender-moon",
    name: "Lavender Reverie",
    subtitle: "Orchids, cherry blossoms & baby's breath",
    stems: "14 stems · Lavender mist wrap",
    wrapColor: "#EFE7FA",
    ribbonColor: "#7E4A82",
    petalColors: ["#DFCDF5", "#F8C8DC", "#FFF9F4"],
    backdrop: "from-[#FAF7FE] to-[#EFE7FA]/75",
  },
  {
    id: "crimson-velvet",
    name: "Midnight Velvet",
    subtitle: "Deep crimson roses & champagne foliage",
    stems: "15 stems · Rosewood velvet wrap",
    wrapColor: "#E8C5D3",
    ribbonColor: "#63364B",
    petalColors: ["#B9436D", "#D96A92", "#F5C6D8"],
    backdrop: "from-[#FFF6F9] to-[#F5C6D8]/45",
  },
];

function MiniBouquetIllustration({ preset }: { preset: BouquetPresetPreview }) {
  const [c1, c2, c3] = preset.petalColors;
  return (
    <svg viewBox="0 0 220 200" className="h-44 w-full" fill="none" aria-hidden="true">
      <circle cx="110" cy="92" r="74" fill="#FFFFFF" fillOpacity="0.72" />
      {/* Foliage stems */}
      <path d="M110 132L74 68" stroke="#90A88D" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M110 132L146 68" stroke="#90A88D" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="78" cy="84" rx="10" ry="5" transform="rotate(-32 78 84)" fill="#B8CBB5" />
      <ellipse cx="142" cy="84" rx="10" ry="5" transform="rotate(32 142 84)" fill="#B8CBB5" />

      {/* Back cone */}
      <path
        d="M66 104L110 182L154 104C135 95 85 95 66 104Z"
        fill={preset.wrapColor}
        stroke="#E4C8D4"
        strokeWidth="1.4"
      />

      {/* Blooms */}
      <circle cx="86" cy="86" r="19" fill={c2} />
      <circle cx="134" cy="86" r="19" fill={c3} stroke="#E9D6C2" strokeWidth="1" />
      <circle cx="110" cy="70" r="22" fill={c1} />
      <circle cx="110" cy="70" r="12" fill={c2} fillOpacity="0.55" />
      <circle cx="98" cy="100" r="14" fill={c3} />
      <circle cx="122" cy="100" r="14" fill={c1} />

      {/* Front wrap fold */}
      <path
        d="M76 112L110 183L144 112C127 120 93 120 76 112Z"
        fill={preset.wrapColor}
        stroke="#DEC0CE"
        strokeWidth="1.2"
      />

      {/* Bow */}
      <path
        d="M110 144C102 135 88 135 86 142C84 148 94 152 110 146Z"
        fill={preset.ribbonColor}
      />
      <path
        d="M110 144C118 135 132 135 134 142C136 148 126 152 110 146Z"
        fill={preset.ribbonColor}
      />
      <path d="M107 148L96 172" stroke={preset.ribbonColor} strokeWidth="3" strokeLinecap="round" />
      <path d="M113 148L124 172" stroke={preset.ribbonColor} strokeWidth="3" strokeLinecap="round" />
      <circle cx="110" cy="145" r="4.5" fill="#63364B" />
    </svg>
  );
}

export function BouquetGallerySection() {
  return (
    <section id="bouquets" className="py-20 sm:py-28 bg-white/80 border-y border-[#F0D7E1]/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Virtual Bouquet Gallery"
          title="Blooms that never fade,"
          accentWord="wrapped to order"
          description="Start from a signature LOVIQUE arrangement or compose your own stem-by-stem inside the interactive Bouquet Studio."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CURATED_BOUQUETS.map((bouquet, idx) => (
            <motion.div
              key={bouquet.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
            >
              <EditorialCard className="group h-full flex flex-col overflow-hidden p-4 hover:-translate-y-1 hover:border-[#E2B5C8]">
                <div
                  className={`rounded-[22px] bg-gradient-to-b ${bouquet.backdrop} p-4 border border-[#F3DCE6]/70 transition-transform duration-300 group-hover:scale-[1.01]`}
                >
                  <MiniBouquetIllustration preset={bouquet} />
                </div>
                <div className="mt-4 flex-1 flex flex-col justify-between px-1.5 pb-1">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#A34F72]">
                      {bouquet.stems}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-medium text-[#49343E]">
                      {bouquet.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#7B616E]">
                      {bouquet.subtitle}
                    </p>
                  </div>
                  <div className="mt-5">
                    <LinkButton
                      href={`/create?preset=${bouquet.id}`}
                      variant="secondary"
                      size="sm"
                      className="w-full justify-between"
                    >
                      Customize Bouquet
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </LinkButton>
                  </div>
                </div>
              </EditorialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
