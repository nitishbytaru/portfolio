import React from "react";
import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import type { Project } from "@/lib/schema";
import Tile, { TileTone } from "@/components/board/Tile";

const TONES: TileTone[] = ["black", "amber", "indigo", "mint"];

const Platform = ({ icon: Icon, children }: { icon: typeof Globe; children: React.ReactNode }) => (
  <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-indigo max-md:px-2 max-md:text-xs">
    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
    <span className="min-w-0 truncate">{children}</span>
  </span>
);

/** One tile per product, for projects that hold several. Each opens that product's own address. */
export default function ProjectApps({ project }: { project: Project }) {
  if (!project.apps?.length) return null;
  const onAndroid = project.playStoreLink !== undefined;

  return (
    <section aria-label={`Apps in ${project.title}`} className="grid gap-4 max-md:col-span-2 max-md:gap-2 md:grid-cols-2 lg:col-span-12 lg:gap-5">
      {project.apps.map((app, index) => (
        <Tile
          key={app.link}
          as="a"
          href={app.link}
          target="_blank"
          rel="noopener noreferrer"
          interactive
          tone={TONES[index % TONES.length]}
          className="group !flex flex-col gap-3 p-6 max-md:gap-2 max-md:p-3"
        >
          <span className="flex items-start justify-between gap-3">
            <h2 className="wide text-3xl font-extrabold leading-tight max-md:text-xl">{app.name}</h2>
            <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 max-md:h-5 max-md:w-5" aria-hidden="true" />
          </span>
          <span className="block max-w-prose text-lg leading-snug max-md:text-sm">{app.description}</span>
          <span className="mt-auto flex flex-wrap gap-2 pt-2 max-md:gap-1 max-md:pt-1">
            <Platform icon={Globe}>{new URL(app.link).hostname}</Platform>
            {onAndroid && <Platform icon={Smartphone}>{project.playStoreLink ? "Android" : "Android soon"}</Platform>}
          </span>
        </Tile>
      ))}
    </section>
  );
}
