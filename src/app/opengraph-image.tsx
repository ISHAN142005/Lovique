import { ImageResponse } from "next/og";
import { BRAND_CONFIG } from "@/config/brand";

export const alt = `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #FFF9F4 0%, #FCE8EF 52%, #E9DDF8 100%)",
          padding: "56px",
          fontFamily: "Georgia, serif",
          color: "#49343E",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            borderRadius: "40px",
            backgroundColor: "rgba(255, 253, 249, 0.9)",
            border: "2px solid #E9D6C2",
            padding: "48px 64px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "84px",
              height: "84px",
              borderRadius: "9999px",
              backgroundColor: "#63364B",
              color: "#FFF9F4",
              fontSize: "34px",
              letterSpacing: "4px",
              marginBottom: "24px",
              border: "3px solid #E9D6C2",
            }}
          >
            LQ
          </div>

          <div
            style={{
              fontSize: "20px",
              letterSpacing: "8px",
              textTransform: "uppercase",
              color: "#A34F72",
              marginBottom: "18px",
            }}
          >
            {BRAND_CONFIG.name}
          </div>

          <div
            style={{
              fontSize: "54px",
              lineHeight: 1.15,
              fontWeight: 500,
              color: "#49343E",
              maxWidth: "860px",
            }}
          >
            A Little World Made Just For Someone Special.
          </div>

          <div
            style={{
              marginTop: "24px",
              fontSize: "22px",
              color: "#7B616E",
            }}
          >
            Bespoke digital bouquets · Wax-sealed letters · Polaroid memories · Interactive surprises
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
