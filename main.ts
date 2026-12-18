// World's Worst Alarm Clock: Wake the Cat.
// Copies the pre-rendered 1024x1024 entry.png beside this file to
// /output/entry.png, the path the grader reads. MAKEFUN_OUTPUT_DIR
// overrides the directory for local runs. No network, no drawing:
// every run writes byte-identical output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
const bytes = readFileSync(src);

// Gate caps: a whole PNG/JPEG, at most 1 MiB and 1024x1024 pixels.
if (bytes.length > 1048576) throw new Error(`entry.png is ${bytes.length} bytes, cap is 1048576`);
const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!magic.every((b, i) => bytes[i] === b)) throw new Error("entry.png is not a PNG");
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, cap is 1024x1024`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`wrote entry.png (${width}x${height}, ${bytes.length} bytes)`);
