"use client";

import React from "react";
import { PROJECT_MOTIFS, type ProjectTheme } from "@/lib/schema";
import { Check, Field, inputClass, Select } from "./kit";

const START: ProjectTheme = { background: "#2F5048", accent: "#A5D3BE", motif: "none" };

const MOTIF_LABELS: Record<ProjectTheme["motif"], string> = {
  none: "None",
  dial: "Budget dial",
  race: "Race track and plates",
  bubbles: "Chat bubbles, with bold outlines",
  leaves: "Leaves",
  bars: "Bar chart",
  plate: "Plate and cutlery",
  stories: "Story rings",
};

/** The project's own colours. Off means the card takes a board colour by its position. */
export default function ThemeField({ value, onChange }: { value?: ProjectTheme; onChange: (value: ProjectTheme | undefined) => void }) {
  const color = (label: string, key: "background" | "accent", hint: string) => (
    <Field label={label} hint={hint}>
      {(id) => <input id={id} type="color" value={value?.[key]} onChange={(event) => value && onChange({ ...value, [key]: event.target.value })} className={`${inputClass} h-11 cursor-pointer p-1`} />}
    </Field>
  );

  return (
    <div>
      <Check label="Use this project's own colours" checked={!!value} onChange={(on) => onChange(on ? START : undefined)} />
      {value && (
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          {color("Card colour", "background", "Text turns black or white to stay readable.")}
          {color("Accent colour", "accent", "Used in the drawing, and the button on dark cards.")}
          <Select label="Drawing" value={value.motif} options={PROJECT_MOTIFS} labels={MOTIF_LABELS} onChange={(motif) => onChange({ ...value, motif })} />
        </div>
      )}
    </div>
  );
}
