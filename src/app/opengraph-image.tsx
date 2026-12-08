import { renderInvitationOg } from "@/lib/og";
import { sides } from "@/lib/wedding";

export const alt = `${sides.groom.pairName} · Sunday, 31 January 2027 · Chennai`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderInvitationOg(sides.groom);
}
