// Strategy: bid one point above cost (3 * size + 1) whenever capacity
// covers the order and that bid does not exceed the ceiling; otherwise pass.
import { readFileSync } from "node:fs";

const nums: number[] = readFileSync(0, "utf8")
  .trim()
  .split(/\s+/)
  .filter(Boolean)
  .map(Number);
const n: number = nums[0] ?? 0;
const out: string[] = [];
for (let i = 0; i < n; i++) {
  const base = 1 + i * 5;
  const size = nums[base + 1];
  const ceiling = nums[base + 2];
  const capacity = nums[base + 3];
  const bid = 3 * size + 1;
  out.push(capacity >= size && bid <= ceiling ? String(bid) : "pass");
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
