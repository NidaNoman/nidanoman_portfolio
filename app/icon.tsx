import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 32,
  height: 32
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,#3B82F6,#06B6D4,#8B5CF6)",
          color: "#030712",
          fontSize: 13,
          fontWeight: 900
        }}
      >
        NN
      </div>
    ),
    size
  );
}
