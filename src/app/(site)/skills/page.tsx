import type { Metadata } from "next";
import SkillsBoard from "@/components/board/SkillsBoard";
import Wordmark from "@/components/board/Wordmark";
import { getSkillGroupsWithUsage } from "@/lib/content";
import { skillsSummary } from "@/lib/summaries";

export const metadata: Metadata = { title: "Skills", description: skillsSummary() };

export default function SkillsPage() {
  return (
    <div>
      <Wordmark className="mb-6">Skills</Wordmark>
      <SkillsBoard groups={getSkillGroupsWithUsage()} />
    </div>
  );
}
