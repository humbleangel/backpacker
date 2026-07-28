import { enter, action, leave } from "../src/index.js";

async function fetchMock(url: string): Promise<string> {
  enter("fetch", `url=${url}`);
  await new Promise((r) => setTimeout(r, 50));
  action("fetch", `response received for ${url}`);
  const data = `<response from ${url}>`;
  leave("fetch", `data_len=${data.length}`);
  return data;
}

async function main(): Promise<void> {
  enter("main", "starting concurrent fetches");
  const results = await Promise.all([
    fetchMock("https://example.com/api/1"),
    fetchMock("https://example.com/api/2"),
  ]);
  leave("main", `got ${results.length} responses`);
}

main();
