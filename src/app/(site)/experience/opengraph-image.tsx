import { getExperience } from "@/lib/content";
import { rangeLabel } from "@/lib/layout";
import { CARD_SIZE, CARD_TYPE, shareCard } from "@/lib/share-card";
import { experienceSummary } from "@/lib/summaries";

export const size = CARD_SIZE;
export const contentType = CARD_TYPE;
export const alt = "Experience preview card";

const MAX_ROLES = 3;

export default async function Image() {
  return shareCard({
    title: "Experience",
    text: experienceSummary(),
    background: "#F0ADFF",
    children: (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 20, position: "absolute", left: 640, top: 80, width: 496, height: 490 }}>
        {getExperience().slice(0, MAX_ROLES).map((role) => (
          <div key={role.id} style={{ display: "flex", flexDirection: "column", padding: "20px 28px", borderRadius: 20, background: "#FFFFFF" }}>
            <div style={{ display: "flex", fontFamily: "Archivo Wide", fontSize: 30 }}>{role.company}</div>
            <div style={{ display: "flex", marginTop: 6, fontSize: 26 }}>{role.role}</div>
            <div style={{ display: "flex", marginTop: 4, fontSize: 22, color: "#595959" }}>{rangeLabel(role.start, role.end)}</div>
          </div>
        ))}
      </div>
    ),
  });
}
