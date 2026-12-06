import { ImageResponse } from "next/og";

export const alt = "Shakib Al Hasan, M.Sc. Data Science & AI student at Universität Hamburg";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card for LinkedIn, Slack, WhatsApp etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f8fafc",
          borderLeft: "24px solid #1d4ed8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, color: "#0f172a" }}>Shakib Al Hasan</div>
        <div style={{ fontSize: 38, color: "#1d4ed8", marginTop: 16 }}>
          M.Sc. Data Science &amp; AI · Universität Hamburg
        </div>
        <div style={{ fontSize: 30, color: "#334155", marginTop: 36, lineHeight: 1.4 }}>
          Working student roles in data and machine learning, up to 20 h/week from January 2027
        </div>
        <div style={{ fontSize: 26, color: "#64748b", marginTop: 40 }}>
          PySpark · PyTorch · Hugging Face · SQL · IEEE ICKG 2025
        </div>
      </div>
    ),
    size
  );
}
