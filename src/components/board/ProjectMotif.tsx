import React from "react";
import type { ProjectTheme } from "@/lib/schema";

const PLATES = ["#D8262C", "#1F5BC4", "#2E8F4E", "#F3701D", "#8C4FD9", "#F3C12F"];
const TRACK = "M40 150 C40 105 70 100 120 95 C165 90 150 40 205 32 C260 24 270 85 300 88 C335 92 372 72 376 118 C380 165 325 165 300 158 C270 150 255 190 215 190 L75 188 C50 186 40 172 40 150 Z";
const BARS = [70, 120, 95, 160, 135, 205];

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

const Leaf = ({ transform, fill }: { transform: string; fill: string }) => (
  <g transform={transform}>
    <path d="M0 0 C-58 -42 -52 -118 0 -160 C52 -118 58 -42 0 0 Z" fill={fill} />
    <path d="M0 0 V-128 M0 -48 L24 -72 M0 -48 L-24 -72 M0 -84 L18 -104 M0 -84 L-18 -104" stroke="#000" strokeOpacity="0.3" strokeWidth="4" {...line} />
  </g>
);

const drawings: Record<Exclude<ProjectTheme["motif"], "none">, (accent: string) => React.ReactNode> = {
  dial: (accent) => (
    <>
      <path d="M60 230 A140 140 0 0 1 340 230" stroke={accent} strokeOpacity="0.25" strokeWidth="26" {...line} />
      <path className="motif-draw" pathLength={1} d="M60 230 A140 140 0 0 1 270 109" stroke={accent} strokeWidth="26" {...line} />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d="M22 230 H34" transform={`rotate(${i * 15} 200 230)`} stroke={accent} strokeOpacity="0.6" strokeWidth="4" {...line} />
      ))}
    </>
  ),
  race: (accent) => (
    <>
      <path d={TRACK} stroke="#2B2B2B" strokeWidth="22" {...line} />
      <path className="motif-draw" pathLength={1} d={TRACK} stroke={accent} strokeWidth="22" {...line} />
      <path d={TRACK} stroke="#000" strokeWidth="2.5" strokeDasharray="10 10" {...line} strokeLinecap="butt" />
      {PLATES.map((color, i) => (
        <g key={color}>
          <circle cx={62 + i * 55} cy="252" r="22" fill={color} />
          <circle cx={62 + i * 55} cy="252" r="7" fill="#000" />
        </g>
      ))}
    </>
  ),
  bubbles: (accent) => (
    <g stroke="#000" strokeWidth="6" strokeLinejoin="round">
      <path d="M50 40 H210 a18 18 0 0 1 18 18 V96 a18 18 0 0 1 -18 18 H92 L62 138 V114 H50 a18 18 0 0 1 -18 -18 V58 a18 18 0 0 1 18 -18 Z" fill="#fff" />
      <path d="M210 130 H350 a18 18 0 0 1 18 18 V186 a18 18 0 0 1 -18 18 H340 V228 L310 204 H210 a18 18 0 0 1 -18 -18 V148 a18 18 0 0 1 18 -18 Z" fill={accent} />
      <path d="M280 28 H352 a16 16 0 0 1 16 16 V66 a16 16 0 0 1 -16 16 H280 a16 16 0 0 1 -16 -16 V44 a16 16 0 0 1 16 -16 Z" fill="#58A0F5" />
    </g>
  ),
  leaves: (accent) => (
    <>
      <path className="motif-draw" pathLength={1} d="M200 300 V130" stroke="#000" strokeOpacity="0.55" strokeWidth="8" {...line} />
      <Leaf transform="translate(200 215) rotate(-58)" fill={accent} />
      <Leaf transform="translate(200 215) rotate(58)" fill={accent} />
      <Leaf transform="translate(200 170)" fill={accent} />
    </>
  ),
  bars: (accent) => (
    <>
      {BARS.map((height, i) => (
        <rect key={i} x={40 + i * 56} y={270 - height} width="38" height={height} rx="8" fill={i % 2 ? accent : "#fff"} fillOpacity={i % 2 ? 1 : 0.35} />
      ))}
      <path className="motif-draw" pathLength={1} d="M59 170 L115 120 L171 145 L227 80 L283 105 L339 35" stroke="#fff" strokeWidth="6" {...line} />
    </>
  ),
  plate: (accent) => (
    <>
      <circle cx="200" cy="150" r="98" fill="#fff" />
      <circle cx="200" cy="150" r="66" fill={accent} />
      <path d="M58 60 V105 M76 60 V105 M94 60 V105 M58 105 a18 18 0 0 0 36 0 M76 123 V240 M330 240 V60 c-26 20 -30 70 -22 100 H330" stroke="#fff" strokeWidth="9" {...line} />
    </>
  ),
  stories: (accent) => (
    <>
      {[70, 200, 330].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="130" r="54" stroke={accent} strokeWidth="9" fill="none" />
          <circle cx={cx} cy="130" r="40" fill="#fff" fillOpacity="0.3" />
        </g>
      ))}
    </>
  ),
};

/** Decoration behind an open project card, drawn from the project itself. */
export default function ProjectMotif({ theme, className = "" }: { theme?: ProjectTheme; className?: string }) {
  if (!theme || theme.motif === "none") return null;
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className={`motif pointer-events-none absolute ${className}`}>
      {drawings[theme.motif](theme.accent)}
    </svg>
  );
}
