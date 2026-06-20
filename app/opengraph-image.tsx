import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DefiScout, the best DeFi yield scouted live";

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
          backgroundColor: "#06080a",
          backgroundImage:
            "radial-gradient(900px 500px at 80% -10%, rgba(34,211,238,0.20), transparent 60%), radial-gradient(700px 500px at 10% 110%, rgba(52,211,153,0.22), transparent 60%)",
          color: "#eef4f3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 30,
            color: "#5ff0b8",
            fontWeight: 700,
            letterSpacing: -0.5,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: "#34d399",
            }}
          />
          DefiScout
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            marginTop: 32,
            maxWidth: 980,
          }}
        >
          The best DeFi yield, scouted live.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#8b9a98",
            marginTop: 28,
            maxWidth: 900,
          }}
        >
          Uniswap and PancakeSwap, on Base, BSC and Ethereum. On-chain, in seconds.
        </div>
      </div>
    ),
    { ...size },
  );
}
