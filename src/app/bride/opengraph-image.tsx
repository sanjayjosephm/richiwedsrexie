import { sides } from "@/lib/wedding";
import { renderInvitationOg } from "@/lib/og";

export const alt = `${sides.bride.pairName} · Sunday, 31 January 2027 · Chennai`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderInvitationOg(sides.bride);
}
