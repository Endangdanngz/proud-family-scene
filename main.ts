// A one-line family scene for a make.fun contest: make the AI judge feel proud.
// A small role reversal at bedtime carries the whole scene.

import { mkdirSync, writeFileSync } from "node:fs";

const storyteller = "my daughter";
const listener = "me";
const scene = `Tonight ${storyteller} read the bedtime story to ${listener} — slowly, stumbling over the big words — because she had noticed I was the one who could not sleep.`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", scene + "\n", "utf8");
console.log(scene);
