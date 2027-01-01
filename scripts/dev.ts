import { watch } from "node:fs";
import { execFileSync } from "node:child_process";
function rebuild() {
  execFileSync(process.execPath, ["scripts/build.ts"], { stdio: "inherit" });
}
rebuild();
await import("./serve.ts");
let timeout: NodeJS.Timeout;
for (const dir of ["content", "public", "src", "scripts"])
  watch(dir, { recursive: true }, () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      try {
        rebuild();
      } catch {
        console.error("Build failed");
      }
    }, 200);
  });
