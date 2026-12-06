// one-liner-job-2027: what AI does to one specific kind of work by 2027 —
// a prediction pinned to a real job, in one line. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line naming the job and what AI will do to it, with a
// detail only someone who does that work would think of — funny and chilling
// in a single beat.
const LINE =
  "By 2027 AI will write the ad, buy the ad, and click the ad — my job will be explaining to the client why the robot deserves the bonus.";

// The gate: 1 to 140 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-140 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
