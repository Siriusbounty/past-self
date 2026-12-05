// One Line to Your Past Self Before That Trade — v1.
// Writes the line to /output/entry.txt (1-280 chars, UTF-8, deterministic).
// Angle: 3:12 a.m., 100x-long LUNA at $87 on a stranger's chart — the specific
// trade, the falsifying fact (worth $0.0001 in a week), and the rent-money punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me, it’s 3:12 a.m. — you’re about to 100x-long LUNA at $87 because a stranger’s chart said ‘moon’. In a week it’s $0.0001, so put the phone down: the only thing going to the moon tonight is your rent money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
