import time
import os
import threading

_humanlog_path = os.environ.get("BACKPACKER_LOG", "humanlog.txt")
_lock = threading.Lock()


def set_logfile(path: str):
    global _humanlog_path
    _humanlog_path = path


def _ts() -> str:
    return time.strftime("%Y-%m-%d %H:%M:%S")


def _write(line: str):
    with _lock:
        with open(_humanlog_path, "a", encoding="utf-8") as f:
            f.write(line + "\n")


def enter(location: str, carrying: str = ""):
    _write(f"{_ts()} ENTER {location} | {carrying}")


def action(location: str, doing: str):
    _write(f"{_ts()} ACTION {location} | {doing}")


def leave(location: str, carrying: str = ""):
    _write(f"{_ts()} LEAVE {location} | {carrying}")


def footprint(location: str, message: str):
    _write(f"{_ts()} MARK {location} | {message}")
