import { readFileSync } from "node:fs";
import { enter, action, leave } from "../src/index.js";

function loadConfig(path: string): { content: string; size: number } | null {
  enter("load_config", `path=${path}`);
  try {
    const data = readFileSync(path, "utf-8");
    action("load_config", `read ${data.length} bytes`);
    const result = { content: data, size: data.length };
    leave("load_config", "status=ok");
    return result;
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    leave("load_config", `status=error, ${msg}`);
    return null;
  }
}

loadConfig("config.txt");
