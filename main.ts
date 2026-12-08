import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One system-prompt line for AI coding agents. It targets the failure mode
// where an agent invents a library call that does not exist, then builds on
// top of the invented call as if it were real.
const sentence =
  "Never call a function you have not verified: check its exact name, arguments, and return value in the installed library or docs, and state what you could not confirm.";

const outPath = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate accepts only UTF-8 text of 1 to 200 characters that is not
// only whitespace, so refuse to write anything that would fail it.
const length = [...sentence].length;
if (sentence.trim().length === 0) {
  fail("sentence is blank");
}
if (length < 1 || length > 200) {
  fail(`sentence is ${length} characters, outside the 1-200 range`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, sentence, "utf8");

// Read the file back and confirm it holds exactly the sentence we meant
// to write, so a silent write failure can never pass as a valid entry.
const written = readFileSync(outPath, "utf8");
if (written !== sentence) {
  fail("written file does not match the sentence");
}
console.log(`Wrote ${length} characters to ${outPath}`);
