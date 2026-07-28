import backpacker as bp


def load_config(path: str) -> dict:
    bp.enter("load_config", f"path={path}")
    try:
        with open(path, "r") as f:
            data = f.read()
        bp.action("load_config", f"read {len(data)} bytes")
        result = {"content": data, "size": len(data)}
        bp.leave("load_config", "status=ok")
        return result
    except FileNotFoundError as e:
        bp.leave("load_config", f"status=error, {e}")
        return {}


load_config("config.txt")
