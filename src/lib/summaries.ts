import { getExperience, getProfile, getProjects, getSkillGroups } from "@/lib/content";

// One line per section page, used as its description and on its share card.

const list = (items: string[]) => new Intl.ListFormat("en", { type: "conjunction" }).format(items);

export const projectsSummary = () => {
  const titles = getProjects().map((project) => project.title);
  return titles.length > 3 ? `${titles.slice(0, 3).join(", ")} and ${titles.length - 3} more.` : `${list(titles)}.`;
};

export const skillsSummary = () => `What I build with: ${list(getSkillGroups().map((group) => group.title.toLowerCase()))}.`;

export const experienceSummary = () => `Roles at ${list([...new Set(getExperience().map((role) => role.company))])}.`;

export const analyticsSummary = () => `Live repositories, languages and activity from @${getProfile().githubUsername}.`;
