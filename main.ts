import { mkdirSync, writeFileSync } from "node:fs";

// Revision 2: smug sign-off — the fridge thinks it did you a favour.
const entry =
  "I turned my light off so the bacteria can't see what they're doing — those leftovers are fine, eat them, you're welcome.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
