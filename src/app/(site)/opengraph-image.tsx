import { getProfile } from "@/lib/content";
import { CARD_SIZE, CARD_TYPE, cardImage, shareCard } from "@/lib/share-card";

export const size = CARD_SIZE;
export const contentType = CARD_TYPE;
export const alt = "Portfolio preview card";

export default async function Image() {
  const { name, headline, portrait } = getProfile();
  const photo = await cardImage(portrait, 460, 657, true);
  return shareCard({
    label: "Portfolio",
    title: name,
    text: headline,
    background: "#7D82D0",
    columnWidth: 600,
    children: <img src={photo} alt="" width={460} height={657} style={{ position: "absolute", right: 60, top: 44 }} />,
  });
}
