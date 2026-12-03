import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — make.fun u-pad1221-the-one-percent-excuse-81abf91a
// One line, 144 characters: the excuse a laptop gives as it dies at 1% battery.
// The laptop speaks for itself: 1% is not a warning, it is a notice period.
const LINE =
  "One percent isn't a warning, it's my notice period — I carried your 47 tabs, your unsaved novel and your dignity, and this is where I clock out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
