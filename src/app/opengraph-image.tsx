import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0a0a0b 0%, #202024 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#c9a35c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#0a0a0b",
            }}
          >
            Z
          </div>
          <span style={{ fontSize: 28, color: "#fafaf8", fontWeight: 600, letterSpacing: -0.5 }}>
            {siteConfig.business.name.toUpperCase()}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 700, color: "#fafaf8", lineHeight: 1.1, maxWidth: 900 }}>
            Seu carro limpo sem sair do condomínio.
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#b9b8b4", maxWidth: 780 }}>
            Agende pelo WhatsApp, acompanhe o serviço e receba o aviso quando estiver pronto.
          </div>
        </div>
      </div>
    ),
    size
  );
}
