// Card design v3 (wordmark + logos). Changing this file refreshes the image URL hash.
import { renderShareCard, shareCardAlt, shareCardSize } from "@/lib/shareCard";

export const alt = shareCardAlt;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareCard();
}
