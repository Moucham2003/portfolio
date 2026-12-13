import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/site";

export const alt = `${profile.name}, full stack developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview card shown when the site link is shared (LinkedIn, WhatsApp, X).
export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 36,
          background: "linear-gradient(135deg, #1637f0, #4a6bff)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 72px",
            borderRadius: 40,
            background: "#fff",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
            <div style={{ fontSize: 30, color: "#1f3dff", fontWeight: 700 }}>
              Full stack developer
            </div>
            <div
              style={{
                marginTop: 16,
                fontSize: 76,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: -3,
                color: "#111",
              }}
            >
              {profile.name}
            </div>
            <div style={{ marginTop: 28, fontSize: 32, color: "#6b6b70", lineHeight: 1.3 }}>
              {profile.headline}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            width={320}
            height={320}
            alt=""
            style={{ borderRadius: 999, objectFit: "cover", border: "6px solid #111" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
