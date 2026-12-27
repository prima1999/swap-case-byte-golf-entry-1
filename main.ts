import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const [name] = readdirSync("/input");
const text = readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped);
