import { mkdirSync, writeFileSync } from "node:fs";

// One line spoken BY a CAPTCHA challenge TO a human proving they are not a robot.
const LINE =
  "To prove you're human, please click the wrong box once. Robots never miss — and neither do you, which is exactly why I'm suspicious.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
