import { enter, action, leave } from "../src/index.js";

function processItems(items: string[]): void {
  enter("process_items", `count=${items.length}`);
  for (let i = 0; i < items.length; i++) {
    action("process_items", `item ${i + 1}/${items.length}: ${items[i]}`);
  }
  leave("process_items", `processed ${items.length} items`);
}

processItems(["alpha", "beta", "gamma", "delta"]);
