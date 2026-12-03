// The Seriously Upgraded Fried Rice Recipe — entry program.
// Writes the entry text (at most 1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  `UPGRADED FRIED RICE — serves 2.
Sauce: 2 tbsp soy, 1 tbsp oyster sauce, 1 tsp sesame oil, 1 tsp sugar, pinch white pepper. Protein: 150g chicken, diced. Veg: 100g peas and carrots, 2 spring onions. Egg: 2, beaten. Aromatics: 3 garlic cloves, 1 tsp ginger. Rice: 400g cold day-old jasmine.
1) High heat, 1 tbsp oil; fry chicken 3 min, remove. 2) Garlic and ginger, 20 seconds. 3) Egg in, scramble 30 seconds. 4) Rice in; press and toss 3 min till grains jump. 5) Sauce round the wok edge, toss 1 min. 6) Chicken, veg, onions in; toss 1 min. Serve.
Variations: kimchi + gochujang for heat; pineapple + cashews for sweet-salty.
Tips: use cold day-old rice; wok screaming hot first; sauce on the wok wall, not the rice, for separate smoky grains.`;

// The sealed scorer only accepts 1–1000 characters of non-whitespace
// text. Validate before writing so a bad entry fails loudly here instead
// of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 1000) {
    throw new Error(
      `entry text must be 1-1000 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
  // The scorer counts non-whitespace characters, so gate on those too:
  // a recipe padded with spaces must not slip past the 1000-char limit.
  const nonWhitespace = line.replace(/\s/g, "").length;
  if (nonWhitespace < 1 || nonWhitespace > 1000) {
    throw new Error(
      `entry text must be 1-1000 non-whitespace characters, got ${nonWhitespace}`,
    );
  }
  if (line.includes("\r")) {
    throw new Error("entry text must not contain carriage returns");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
