import { getSkillGroups } from "@/lib/content";
import { CARD_SIZE, CARD_TYPE, shareCard } from "@/lib/share-card";
import { skillsSummary } from "@/lib/summaries";

export const size = CARD_SIZE;
export const contentType = CARD_TYPE;
export const alt = "Skills preview card";

const MAX_CHIPS = 16;
const CHIP_COLORS = ["#A7D8D6", "#F0ADFF", "#FFFFFF", "#7D82D0"];

export default async function Image() {
  const chips = getSkillGroups()
    .flatMap((group, index) => group.skills.map((skill) => ({ name: skill.name, color: CHIP_COLORS[index % CHIP_COLORS.length] })))
    .slice(0, MAX_CHIPS);
  return shareCard({
    title: "Skills",
    text: skillsSummary(),
    background: "#FEC067",
    children: (
      <div style={{ display: "flex", flexWrap: "wrap", alignContent: "center", gap: 14, position: "absolute", left: 620, top: 80, width: 520, height: 490 }}>
        {chips.map((chip) => (
          <div key={chip.name} style={{ display: "flex", padding: "12px 24px", borderRadius: 999, background: chip.color, fontSize: 28 }}>{chip.name}</div>
        ))}
      </div>
    ),
  });
}
