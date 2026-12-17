import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Vanilla-Coffee Room Scent (simmer pot): 500 ml water, 30 g whole coffee beans lightly cracked, 1 vanilla pod split lengthwise (or 5 g vanilla sugar), 3 g cinnamon stick, 5 g orange peel, 2 g cocoa nibs, 1 crushed cardamom pod, 10 g brown sugar, pinch of salt. Method: add all to a small pan, heat to a bare simmer (tiny bubbles, never a rolling boil), hold 10 minutes, then set the warm pan on a trivet; top up with 100 ml hot water hourly, max 3 hours, then discard and wash the pan. For a small room, halve everything. Scent: warm vanilla latte meets patisserie—creamy, roasted, faintly spiced, never sugary. Safety: room scent only—do not drink or apply to skin; no oils or solvents; never leave simmering unattended; keep away from children and pets.";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, text + "\n");
chmodSync(file, 0o644);
console.log(text);
