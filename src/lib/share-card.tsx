import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getProfile } from "@/lib/content";

// The preview card X, LinkedIn, WhatsApp and others show for a shared link. Each page's
// `opengraph-image.tsx` draws one during the build, so nothing here runs on the live server.

export const CARD_SIZE = { width: 1200, height: 630 };
export const CARD_TYPE = "image/jpeg";

const root = (...parts: string[]) => path.join(/*turbopackIgnore: true*/ process.cwd(), ...parts);

/** An image from /public as a data URL. The renderer can't read WebP, so everything is converted. */
export async function cardImage(src: string, width: number, height: number, transparent = false) {
  const image = sharp(root("public", src)).resize(width, height, { fit: "cover", position: "left top" });
  const data = await (transparent ? image.png() : image.jpeg({ quality: 92 })).toBuffer();
  return `data:image/${transparent ? "png" : "jpeg"};base64,${data.toString("base64")}`;
}

/** Shrinks the title until its longest word fits the text column. */
const titleSize = (title: string, columnWidth: number) => {
  const longest = Math.max(...title.split(/\s+/).map((word) => word.length));
  return Math.min(84, Math.floor(columnWidth / (longest * 0.8)));
};

interface CardProps {
  title: string;
  text: string;
  background: string;
  color?: string;
  /** Width of the text column; the art gets the rest. */
  columnWidth?: number;
  /** Small line above the title. Defaults to the owner's name. */
  label?: string;
  /** Absolutely positioned art on the right. */
  children?: ReactNode;
}

// X prints the page title over the bottom left corner, so the text stays at the top.
export async function shareCard({ title, text, background, color = "#000000", columnWidth = 500, label, children }: CardProps) {
  const [medium, wide] = await Promise.all(
    ["Archivo-Medium.ttf", "Archivo-ExpandedExtraBold.ttf"].map((file) => readFile(root("src/assets/fonts", file)))
  );
  const png = new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", overflow: "hidden", background, color, fontFamily: "Archivo" }}>
        {children}
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 64, top: 60, width: columnWidth }}>
          <div style={{ display: "flex", fontSize: 28 }}>{label ?? getProfile().name}</div>
          <div style={{ display: "flex", marginTop: 40, fontFamily: "Archivo Wide", fontSize: titleSize(title, columnWidth), lineHeight: 1 }}>{title}</div>
          <div style={{ display: "block", marginTop: 24, fontSize: 29, lineHeight: 1.35, lineClamp: 5 }}>{text}</div>
        </div>
        <div style={{ position: "absolute", right: 36, top: 36, width: 26, height: 26, borderTop: `5px solid ${color}`, borderRight: `5px solid ${color}` }} />
      </div>
    ),
    {
      ...CARD_SIZE,
      fonts: [
        { name: "Archivo", data: medium, weight: 500 },
        { name: "Archivo Wide", data: wide, weight: 800 },
      ],
    }
  );
  // JPEG keeps screenshots small enough for apps that skip heavy previews.
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": CARD_TYPE } });
}

/** A tilted screenshot, like the featured tile on Home. */
export const Shot = ({ src, left, top, width, rotate = -3 }: { src: string; left: number; top: number; width: number; rotate?: number }) => (
  <img
    src={src}
    alt=""
    width={width}
    height={width * 0.625}
    style={{ position: "absolute", left, top, borderRadius: 20, transform: `rotate(${rotate}deg)`, boxShadow: "0 24px 48px rgba(0,0,0,0.45)" }}
  />
);
