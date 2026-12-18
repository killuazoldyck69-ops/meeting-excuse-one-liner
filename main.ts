// One excuse, delivered late but with total confidence.
import { mkdirSync, writeFileSync } from "node:fs";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse =
  "Sorry, I attended it so confidently in my head that my body never received the invitation.";

mkdirSync(targetDir, { recursive: true });
writeFileSync(`${targetDir}/entry.txt`, `${excuse}\n`, "utf8");
