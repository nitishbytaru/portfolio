import { getProjectsBoard } from "@/lib/content";
import { CARD_SIZE, CARD_TYPE, cardImage, shareCard, Shot } from "@/lib/share-card";
import { projectsSummary } from "@/lib/summaries";

export const size = CARD_SIZE;
export const contentType = CARD_TYPE;
export const alt = "Projects preview card";

const SPOTS = [
  { left: 800, top: 100, rotate: 4 },
  { left: 630, top: 215, rotate: -5 },
  { left: 790, top: 390, rotate: -2 },
];

export default async function Image() {
  const projects = getProjectsBoard().panels.slice(0, SPOTS.length);
  const shots = await Promise.all(projects.map((project) => cardImage(project.thumbnail, 960, 600)));
  return shareCard({
    title: "Projects",
    text: projectsSummary(),
    background: "#A7D8D6",
    children: shots.map((src, index) => <Shot key={index} src={src} width={480} {...SPOTS[index]} />),
  });
}
