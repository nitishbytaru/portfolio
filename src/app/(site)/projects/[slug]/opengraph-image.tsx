import { notFound } from "next/navigation";
import { getProjects } from "@/lib/content";
import { isDark } from "@/lib/project-theme";
import { CARD_SIZE, CARD_TYPE, cardImage, shareCard, Shot } from "@/lib/share-card";

export const size = CARD_SIZE;
export const contentType = CARD_TYPE;
export const alt = "Project preview card";

// Drawn during the build, like the project pages.
export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((project) => ({ slug: project.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjects().find((item) => item.slug === slug);
  if (!project) notFound();

  const background = project.theme?.background ?? "#F0ADFF";
  const shot = await cardImage(project.thumbnail, 1440, 900);
  return shareCard({
    title: project.title,
    text: project.shortDescription,
    background,
    color: isDark(background) ? "#FFFFFF" : "#000000",
    children: <Shot src={shot} left={610} top={130} width={720} />,
  });
}
