import asyncio
import backpacker as bp


async def fetch(url: str) -> str:
    bp.enter("fetch", f"url={url}")
    await asyncio.sleep(0.05)
    bp.action("fetch", f"response received for {url}")
    data = f"<response from {url}>"
    bp.leave("fetch", f"data_len={len(data)}")
    return data


async def main():
    bp.enter("main", "starting concurrent fetches")
    results = await asyncio.gather(
        fetch("https://example.com/api/1"),
        fetch("https://example.com/api/2"),
    )
    bp.leave("main", f"got {len(results)} responses")


asyncio.run(main())
