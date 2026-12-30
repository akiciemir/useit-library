import { readdirSync } from "node:fs";

const files = readdirSync(import.meta.dirname).filter((name) => name.endsWith(".ts") && name !== "test.ts");
for (const name of files.sort()) await import(`./${name}`);
