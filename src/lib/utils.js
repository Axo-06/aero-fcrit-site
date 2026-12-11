import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about the custom font sizes in tailwind.config.js.
// Without this, `text-micro` would be treated as a colour and dropped when
// combined with e.g. `text-inkdim`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display-2xl", "display-xl", "display-lg", "display-md", "display-sm", "lede", "label", "micro"] }],
      shadow: [{ shadow: ["gloss", "gloss-lg", "lift", "brass", "focus"] }],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
