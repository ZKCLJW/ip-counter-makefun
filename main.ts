// Fastest Unique IP Counter — count the distinct IPv4 addresses in a list.
//
// Reads the case's list from /input/<id>.in (the only file in /input) and
// writes the count of distinct addresses to /output/<id>.out.
//
// Method: one pass over the file's bytes folds every dotted-decimal address
// into a single 32-bit number (octet values shift in left to right), the
// numbers are sorted, and the distinct runs are counted. Empty lines carry
// no digits, so they are skipped; a last line without a trailing LF still
// counts. Two lines name the same address exactly when they are the same
// text, so equal 32-bit numbers are equal addresses, including 0.0.0.0 and
// 255.255.255.255. Node.js standard library only; no network; deterministic.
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
  let val = 0; // current octet value
  let acc = 0; // address built so far (octets shifted in)
  let has = false; // current line holds any digit

  for (let i = 0; i < buf.length; i++) {
    const c = buf[i];
    if (c === 46) {
      // '.': fold the finished octet into the address.
      acc = (acc << 8) | val;
      val = 0;
      has = true;
    } else if (c === 10) {
      // LF: finish the line; skip it when it held no digits (empty line).
      if (has) {
        nums[n++] = ((acc << 8) | val) >>> 0;
      }
      val = 0;
      acc = 0;
      has = false;
    } else {
      // Digit: accumulate the octet value.
      val = val * 10 + (c - 48);
      has = true;
    }
  }
  // Last line without a trailing LF still counts.
  if (has) {
    nums[n++] = ((acc << 8) | val) >>> 0;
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
