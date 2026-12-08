// Fastest Unique IP Counter — count the distinct IPv4 addresses in a list.
//
// Reads the case's list from /input/<id>.in (the only file in /input) and
// writes the count of distinct addresses to /output/<id>.out.
//
// Method: scan the file line by line with the buffer's own fast search for
// each LF, fold every dotted-decimal address into a single 32-bit number
// (octet values shift in left to right), sort the numbers, and count the
// distinct runs. Empty lines carry no bytes between their LFs, so they are
// skipped; a last line without a trailing LF still counts. Two lines name
// the same address exactly when they are the same text, so equal 32-bit
// numbers are equal addresses, including 0.0.0.0 and 255.255.255.255. Node.js
// standard library only; no network; deterministic.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const inName = readdirSync(inputDir).find((f) => f.endsWith(".in"));
if (inName === undefined) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/unknown.out`, "0\n");
} else {
  const id = inName.slice(0, -3);
  const buf = readFileSync(`${inputDir}/${inName}`);

  // A shortest address line is "0.0.0.0" (7 bytes) plus its LF, so the
  // file can hold at most floor(len / 8) + 1 addresses.
  const nums = new Uint32Array(Math.floor(buf.length / 8) + 1);
  let n = 0;
  let start = 0;
  for (;;) {
    const lf = buf.indexOf(10, start);
    const end = lf === -1 ? buf.length : lf;
    if (end > start) {
      // One non-empty line: fold its four octets into one 32-bit number.
      let acc = 0;
      let val = 0;
      for (let i = start; i < end; i++) {
        const c = buf[i];
        if (c === 46) {
          // '.': fold the finished octet into the address.
          acc = (acc << 8) | val;
          val = 0;
        } else {
          // Digit: accumulate the octet value.
          val = val * 10 + (c - 48);
        }
      }
      nums[n++] = ((acc << 8) | val) >>> 0;
    }
    if (lf === -1) break;
    start = lf + 1;
  }

  const view = nums.subarray(0, n);
  view.sort();
  let distinct = 0;
  for (let i = 0; i < n; i++) {
    if (i === 0 || view[i] !== view[i - 1]) distinct++;
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/${id}.out`, `${distinct}\n`);
}
