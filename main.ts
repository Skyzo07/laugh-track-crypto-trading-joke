// Laugh Track: The Crypto Trading Joke
// One line, under 200 characters, about crypto and trading life.
// Writes the joke to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked the group chat if I should sell — they said HODL, then sold while I was typing.";

// Write the joke exactly, with no trailing newline: the gate counts
// the file's characters, and the entry is the line itself, byte for byte.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
