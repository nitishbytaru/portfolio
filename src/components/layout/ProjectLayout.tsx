"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bell, Camera, ChartColumn, Check, Dumbbell, Globe, Heart, LayoutGrid, Leaf, Lock, LucideIcon, MessageCircle, Search, Shield, Smartphone, Trophy, Upload, User, Utensils, Wallet, Zap } from "lucide-react";
import { isDark, themeStyle } from "@/lib/project-theme";
import type { Project } from "@/lib/schema";
import Tile, { TileTone } from "../board/Tile";
import Wordmark from "../board/Wordmark";
import ScreenDeck from "../board/ScreenDeck";
import ProjectLaunchpad from "../board/ProjectLaunchpad";
import ProjectApps from "../board/ProjectApps";
import { AboutTile, BuiltTile, FeaturesTile, StackTile } from "../board/ProjectStory";

type Neighbour = Pick<Project, "slug" | "title" | "thumbnail"> | null;

interface ProjectLayoutProps {
  project: Project;
  /** Position among visible projects, for the hero colour. */
  index: number;
  previousProject: Neighbour;
  nextProject: Neighbour;
}

const HERO_TONES: TileTone[] = ["mint", "pink", "periwinkle", "violet", "mint"];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="wide mb-5 text-2xl font-extrabold">{children}</h2>
);

const FEATURE_ICONS: [RegExp, LucideIcon][] = [
  [/messag|chat|discussion|comment/i, MessageCircle],
  [/notif|alert|remind/i, Bell],
  [/privacy|anonym|block|secure|protect/i, Shield],
  [/login|auth|jwt|session|registration/i, Lock],
  [/upload|image load|cloudinary/i, Upload],
  [/photo|camera|disease|image/i, Camera],
  [/budget|expense|income|finance|market|spend|afford|\bbills?\b/i, Wallet],
  [/chart|statistic|predict|analy|yield/i, ChartColumn],
  [/profile|user|friend/i, User],
  [/search|browse|discover/i, Search],
  [/multiling|language|cross-platform/i, Globe],
  [/crop|soil|plant|farm|agri/i, Leaf],
  [/mobile|react native|navigation|flexbox|responsive/i, Smartphone],
  [/like|favou?rite|feed|stor(y|ies)|reel/i, Heart],
  [/real-?time|fast|state|cach|offline|sync/i, Zap],
  [/leaderboard/i, Trophy],
  [/gym|workout/i, Dumbbell],
  [/food|calorie/i, Utensils],
];

const featureIcon = (feature: string) => FEATURE_ICONS.find(([pattern]) => pattern.test(feature))?.[1] ?? Check;

const ProjectLayout: React.FC<ProjectLayoutProps> = ({ project, index: currentIndex, previousProject, nextProject }) => {
  const images = project.images?.length ? project.images : [project.thumbnail];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  const heroTone = HERO_TONES[Math.max(currentIndex, 0) % HERO_TONES.length];

  

  return (
    <div>
      <Wordmark className="mb-6 !text-[clamp(2.25rem,6.6vw,5.75rem)]">{project.title}</Wordmark>
      

      <div className="enter-detail grid gap-4 max-md:grid-cols-2 max-md:gap-2 lg:grid-cols-12 lg:gap-5">
        {/* Screens */}
        <Tile as="section" id="screens" aria-label={`${project.title} screenshots`} tone={project.theme ? "plain" : heroTone} style={themeStyle(project.theme)} className="p-3 max-md:col-span-2 sm:p-4 lg:col-span-8 lg:!flex lg:flex-col lg:justify-center">
          <ScreenDeck title={project.title} images={images} dark={!!project.theme && isDark(project.theme.background)} />
        </Tile>

        {/* Actions */}
        <ProjectLaunchpad
          project={project}
          images={images}
          featureIcons={Array.from(new Set(project.features.map(featureIcon)))}
          heroTone={heroTone}
        />

        <ProjectApps project={project} />

        {/* Story */}
        <AboutTile project={project} />
        {project.techStack?.length > 0 && <StackTile techStack={project.techStack} />}
        <BuiltTile project={project} />

        <FeaturesTile features={project.features} iconFor={featureIcon} />

        {/* Close */}
        <nav aria-label="Other projects" className="max-md:col-span-2 grid grid-cols-[auto_minmax(0,1fr)] gap-4 sm:grid-cols-[1fr_auto_2fr] lg:col-span-12 lg:gap-5">
          {previousProject ? (
            <Tile as={Link} href={`/projects/${previousProject.slug}`} tone="white" interactive className="wide col-span-2 flex min-h-11 items-center gap-3 p-5 font-semibold max-md:p-3 max-md:text-sm sm:col-span-1">
              <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
              {previousProject.title}
            </Tile>
          ) : <span className="hidden sm:block" />}
          <Tile as={Link} href="/projects" tone="black" interactive aria-label="Back to all projects" className="flex min-h-14 w-14 items-center justify-center sm:w-16">
            <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          </Tile>
          {nextProject ? (
            <Tile as={Link} href={`/projects/${nextProject.slug}`} tone="black" interactive className="group flex min-h-14 items-stretch justify-between sm:min-h-28">
              <span className="wide flex items-center gap-4 p-5 text-2xl font-extrabold leading-tight max-md:p-3 max-md:text-base sm:p-6">
                Next: {nextProject.title}
                <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="relative hidden w-56 shrink-0 md:block">
                <Image src={nextProject.thumbnail} alt="" fill sizes="224px" className="object-cover object-left-top" />
              </span>
            </Tile>
          ) : <span className="hidden sm:block" />}
        </nav>
      </div>
    </div>
  );
};

export default ProjectLayout;
