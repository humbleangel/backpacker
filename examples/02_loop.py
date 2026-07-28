import backpacker as bp


def process_items(items: list):
    bp.enter("process_items", f"count={len(items)}")
    for i, item in enumerate(items):
        bp.action("process_items", f"item {i+1}/{len(items)}: {item}")
    bp.leave("process_items", f"processed {len(items)} items")


process_items(["alpha", "beta", "gamma", "delta"])
