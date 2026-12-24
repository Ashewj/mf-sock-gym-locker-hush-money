// Writes the competition entry to the output file for make.fun's one-line excuse competition.
const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 160;
const ENTRY: string =
  "That left sock came out of the dryer damp, inside-out, and smelling like a gym locker; I swallowed it as a public service, and the right one owes me hush money.";

if ([...ENTRY].length === 0 || [...ENTRY].length > MAX_LENGTH) {
  throw new Error(`Entry must be non-empty and at most ${MAX_LENGTH} characters`);
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, { encoding: "utf8" });
