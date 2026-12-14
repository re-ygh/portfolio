import { ImageResponse } from "next/og";

export const alt = "Reza Yaghoubi — Software engineer and full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function PortfolioCard() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "74px 76px",
        background: "linear-gradient(120deg,#111622,#0a0a10 58%,#382319)",
        color: "#f9f5f2",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 26, letterSpacing: 1 }}>
        <span
          style={{
            background: "linear-gradient(135deg,#ffdbab,#ff8748)",
            color: "#241106",
            borderRadius: 20,
            padding: "12px 18px",
            fontSize: 38,
            fontWeight: 700,
            marginRight: 20,
          }}
        >
          R.
        </span>
        rezayaghoubi.site
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 86, fontWeight: 700, letterSpacing: -4 }}>Reza Yaghoubi</span>
        <span style={{ fontSize: 33, color: "#ffd0a2", marginTop: 12 }}>
          Software engineer &amp; full-stack developer
        </span>
      </div>
      <div style={{ color: "#c6c5d1", fontSize: 26 }}>Selected projects and case studies</div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 165,
          right: 65,
          width: 275,
          height: 275,
          borderRadius: "50%",
          background: "radial-gradient(circle at 30% 20%,#ffe8bd,#ed965d 28%,#663626 55%,#151628 78%)",
          boxShadow: "0 0 100px #eb905337",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 70 + i * 12,
              left: -84 - i * 16,
              width: 443 + i * 32,
              height: 144 - i * 24,
              borderRadius: "50%",
              border: "2px solid rgba(255,210,161,.62)",
              transform: "rotate(-24deg)",
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
