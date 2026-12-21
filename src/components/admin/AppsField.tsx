"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ProjectApp } from "@/lib/schema";
import { buttonClass, replaceAt, TextArea, TextField } from "./kit";

const MAX_APPS = 4;

/** Products inside one project. Undefined when there are none, so ordinary projects stay unchanged. */
export default function AppsField({ value = [], onChange }: { value?: ProjectApp[]; onChange: (value: ProjectApp[] | undefined) => void }) {
  const edit = (index: number, patch: Partial<ProjectApp>) => onChange(replaceAt(value, index, { ...value[index], ...patch }));

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold text-night-text">Apps in this project</legend>
      <p className="mb-2 text-xs text-night-faint">Only for a project with several products. Each gets its own tile and link.</p>
      {value.map((app, index) => (
        <div key={index} className="mb-4 grid gap-3 sm:grid-cols-2">
          <TextField label={`App ${index + 1} name`} value={app.name} required onChange={(name) => edit(index, { name })} />
          <TextField label={`App ${index + 1} link`} type="url" value={app.link} required onChange={(link) => edit(index, { link: link.trim() })} />
          <TextArea label={`App ${index + 1} description`} className="sm:col-span-2" rows={2} value={app.description} onChange={(description) => edit(index, { description })} />
          <button
            type="button"
            className={`${buttonClass.danger} justify-self-start`}
            aria-label={`Remove app ${index + 1}`}
            onClick={() => {
              const rest = value.filter((_, i) => i !== index);
              onChange(rest.length ? rest : undefined);
            }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
      {value.length < MAX_APPS && (
        <button type="button" className={buttonClass.quiet} onClick={() => onChange([...value, { name: "", description: "", link: "" }])}>
          <Plus className="h-4 w-4" aria-hidden="true" /> Add app
        </button>
      )}
    </fieldset>
  );
}
