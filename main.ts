// CSV column count by the brief's scanner, byte by byte.
//
// For each LF-terminated line, fields = 1 + commas seen while the quote
// flag is off. A double-quote toggles the flag, except that a double-quote
// immediately followed by another one while the flag is on consumes both
// as a literal quote and leaves the flag on. The flag resets at each LF.
// Only bytes 0x2C (comma), 0x22 (double-quote) and 0x0A (LF) mean
// anything; every other byte is inert line content, so the input is
// scanned as raw bytes and never decoded as text.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
if (!name) throw new Error("no .in file in input dir");
const data = readFileSync(join(inDir, name));

// One output line per LF in the input; a count needs at most 6 bytes
// (five digits and the LF) for the bounded inputs, and the buffer
// doubles if a count ever outgrows that.
let out = Buffer.allocUnsafe(Math.max(64, data.length));
let pos = 0;
const emit = (n: number) => {
  if (pos + 12 > out.length) {
    const bigger = Buffer.allocUnsafe(out.length * 2);
    out.copy(bigger);
    out = bigger;
  }
  // Collect the decimal digits least-significant first, then reverse.
  const stack: number[] = [];
  let m = n;
  do {
    stack.push(48 + (m % 10));
    m = (m / 10) | 0;
  } while (m > 0);
  for (let k = stack.length - 1; k >= 0; k--) out[pos++] = stack[k];
  out[pos++] = 0x0a;
};

let fields = 1;
let quoted = false;
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 0x0a) {
    emit(fields);
    fields = 1;
    quoted = false;
  } else if (b === 0x22) {
    if (quoted && data[i + 1] === 0x22) {
      i++; // doubled quote inside quotes: literal, flag stays on
    } else {
      quoted = !quoted;
    }
  } else if (b === 0x2c && !quoted) {
    fields++;
  }
}

writeFileSync(join(outDir, name.slice(0, -3) + ".out"), out.subarray(0, pos));
