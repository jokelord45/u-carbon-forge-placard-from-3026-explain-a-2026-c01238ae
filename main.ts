import { mkdirSync, writeFileSync } from "node:fs";

// Placard from 3026: a museum wall card from the year 3026 explaining
// an ordinary 2026 household object to future archaeologists.
// Object: the microwave oven. Revise: drop the "c." abbreviation so the
// text is unambiguously one sentence, name yesterday's dinner instead of
// food, and sharpen the joke to the classic microwave truth — edges
// scalding, center still cold.
const ENTRY =
  "Microwave oven, 2026: a steel box in which households reheated yesterday's dinner with invisible waves, then waited for a beep announcing the edges were scalding and the center was still cold.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
