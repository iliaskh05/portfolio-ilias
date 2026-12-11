import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/data";

export const ogSize = { width: 1200, height: 630 };

// Files in /public are not bundled into serverless functions on Vercel, so fall back to fetching them.
async function loadPublicFile(publicPath: string) {
  try {
    return await readFile(join(process.cwd(), "public", publicPath));
  } catch {
    const res = await fetch(`${site.url}${publicPath}`);
    if (!res.ok) throw new Error(`OG image fetch failed: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
}

async function toDataUri(publicPath: string) {
  const file = await loadPublicFile(publicPath);
  const isPng = file[0] === 0x89 && file[1] === 0x50 && file[2] === 0x4e && file[3] === 0x47;
  const mime = isPng ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${file.toString("base64")}`;
}

export async function renderOg({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
}) {
  const photo = await toDataUri(image);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#050508",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(192,132,252,0.45), transparent 70%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              IK
            </div>
            <div style={{ display: "flex", height: 2, width: 64, background: "#c084fc" }} />
            <div style={{ display: "flex", fontSize: 20, color: "#d8b4fe", textTransform: "uppercase", letterSpacing: 4 }}>
              {eyebrow}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1, letterSpacing: -2 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 30, color: "#b0b0ba", lineHeight: 1.3 }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#8a8a96" }}>Ilias Kharbouch · Portfolio</div>
        </div>
        <div style={{ display: "flex", flex: 1, padding: "40px 40px 40px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt=""
            width={440}
            height={550}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: 32,
              border: "2px solid rgba(192,132,252,0.55)",
            }}
          />
        </div>
      </div>
    ),
    ogSize
  );
}
