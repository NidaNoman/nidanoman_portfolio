import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Nida Noman - Agentic AI & Full Stack Developer";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#030712",
          color: "#F8FAFC",
          padding: "72px",
          fontFamily: "Inter"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 20%, rgba(59,130,246,.45), transparent 360px), radial-gradient(circle at 80% 0%, rgba(139,92,246,.4), transparent 380px), radial-gradient(circle at 72% 82%, rgba(6,182,212,.28), transparent 320px)"
          }}
        />
        <div style={{ fontSize: 30, color: "#67E8F9", marginBottom: 24 }}>Agentic AI Portfolio</div>
        <div style={{ fontSize: 86, fontWeight: 800, letterSpacing: 0 }}>Nida Noman</div>
        <div style={{ marginTop: 22, fontSize: 38, color: "#CBD5E1" }}>
          Agentic AI & Full Stack Developer
        </div>
      </div>
    ),
    size
  );
}
