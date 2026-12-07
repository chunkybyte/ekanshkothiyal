import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Ekansh Kothiyal — Conversion & UX Consultant";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px 84px",
          background: "#14212C",
          color: "#F4EBDA",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-90px",
            top: "-90px",
            width: "360px",
            height: "360px",
            borderRadius: "50%",
            border: "1px solid rgba(227, 134, 96, 0.32)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "110px",
            bottom: "-70px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background: "rgba(227, 134, 96, 0.12)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#E38660",
          }}
        >
          <span>Conversion &amp; UX Consultant</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>Dehradun — Worldwide</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              fontSize: "78px",
              lineHeight: 1.05,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              color: "#F4EBDA",
              fontFamily: "Georgia, serif",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Your site is telling the</span>
            <span style={{ color: "#E38660", fontStyle: "italic" }}>wrong story.</span>
          </div>

          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.45,
              color: "#C7CCC4",
              maxWidth: "780px",
            }}
          >
            I don&apos;t optimise pages. I rewrite the story your site tells — so the right
            visitor feels understood, and the right decision feels obvious.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(236, 227, 210, 0.18)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#9EA7A0",
          }}
        >
          <span style={{ color: "#F4EBDA", fontWeight: 600 }}>Ekansh Kothiyal</span>
          <span>ekanshkothiyal.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
