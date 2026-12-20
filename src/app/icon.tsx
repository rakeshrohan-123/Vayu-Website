import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background: "#142B49",
          color: "#FFFFFF",
          fontSize: 20,
          fontWeight: 800,
          fontFamily: "sans-serif",
          borderRadius: 7,
          position: "relative",
        }}
      >
        V
        <div
          style={{
            position: "absolute",
            bottom: 6,
            right: 5,
            width: 8,
            height: 2,
            background: "#20A68A",
            borderRadius: 2,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
