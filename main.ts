import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory: string = dirname(fileURLToPath(import.meta.url));
const sentence: string = readFileSync(resolve(scriptDirectory, "sentence.txt"), "utf8");

if (sentence.length < 1 || sentence.length > 119 || sentence.trim().length === 0) {
  throw new Error("Entry source rejected: supply 1 to 119 characters with non-whitespace text.");
}
if (/[^\x00-\x7f]/.test(sentence)) {
  throw new Error("Entry source rejected: every character must belong to ASCII.");
}
if (/[\r\n]/.test(sentence)) {
  throw new Error("Entry source rejected: remove all carriage returns and line feeds.");
}

const outputDirectory: string = resolve(
  scriptDirectory,
  process.env.MAKEFUN_OUTPUT_DIR ?? "output",
);
const entryPath: string = resolve(outputDirectory, "entry.txt");
const entry: string = `${sentence}\n`;

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

const writtenEntry: Buffer = readFileSync(entryPath);
if (!writtenEntry.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("Entry verification failed: saved bytes differ from the expected UTF-8 output.");
}
