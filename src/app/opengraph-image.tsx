import { ImageResponse } from "next/og";

export const alt = "Vayu Technologies — Technology. People. Possibilities.";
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
          justifyContent: "space-between",
          background: "#142B49",
          padding: "72px 80px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#FFFFFF",
              color: "#142B49",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            V
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 5 }}>
              VAYU
            </div>
            <div
              style={{
                fontSize: 12,
                letterSpacing: 6,
                color: "rgba(255,255,255,0.55)",
                marginTop: 4,
              }}
            >
              TECHNOLOGIES
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: 56,
              height: 4,
              background: "#20A68A",
              marginBottom: 36,
            }}
          />
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -3,
              maxWidth: 900,
            }}
          >
            Technology. People. Possibilities.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 24,
              color: "rgba(255,255,255,0.6)",
              maxWidth: 780,
              lineHeight: 1.4,
            }}
          >
            Business services, applied AI products and practical learning.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 36,
            fontSize: 18,
            color: "rgba(255,255,255,0.45)",
            letterSpacing: 1,
          }}
        >
          <span>BUSINESS SERVICES</span>
          <span style={{ color: "#2878D0" }}>·</span>
          <span>TECHNOLOGY PRODUCTS</span>
          <span style={{ color: "#2878D0" }}>·</span>
          <span>LEARNING</span>
        </div>

        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 340,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 40,
            paddingRight: 80,
            opacity: 0.35,
          }}
        >
          {[0.4, 0.7, 0.25, 0.55].map((opacity, index) => (
            <div
              key={index}
              style={{
                height: 2,
                width: index % 2 === 0 ? 220 : 160,
                background: index === 1 ? "#20A68A" : "#2878D0",
                opacity,
                borderRadius: 2,
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
