import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";

const output = "public/the-living-room-demo.zip";

try {
  mkdirSync("public", { recursive: true });
  execFileSync("git", ["archive", "--format=zip", "--prefix=the-living-room-demo/", "HEAD", "-o", output], { stdio: "inherit" });
  console.log(`Demo bundle written to ${output}`);
} catch {
  console.warn("Demo bundle skipped: git archive is unavailable in this build.");
}
