import type { Metadata } from "next";
import ProjectsBoard from "@/components/board/ProjectsBoard";
import Wordmark from "@/components/board/Wordmark";
import { getProjectsBoard } from "@/lib/content";
import { projectsSummary } from "@/lib/summaries";

export const metadata: Metadata = { title: "Projects", description: projectsSummary() };

export default function ProjectsPage() {
  const { panels, more } = getProjectsBoard();
  return (
    <div>
      <Wordmark className="mb-6">Projects</Wordmark>
      <ProjectsBoard panels={panels} more={more} />
    </div>
  );
}
