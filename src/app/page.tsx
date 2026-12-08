import Invitation from "@/components/Invitation";
import { invitationMetadata } from "@/lib/pageMeta";
import { sides } from "@/lib/wedding";

export const revalidate = 60;
export const metadata = invitationMetadata(sides.groom);

export default function GroomInvitation() {
  return <Invitation cfg={sides.groom} />;
}
