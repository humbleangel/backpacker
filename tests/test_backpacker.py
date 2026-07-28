import os
import tempfile
import backpacker as bp


def test_write_creates_file():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.enter("test", "hello")
        assert os.path.exists(path)


def test_enter_writes_line():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.enter("func", "x=1")
        with open(path) as f:
            line = f.read().strip()
        assert "ENTER func" in line
        assert "x=1" in line


def test_leave_writes_line():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.leave("func", "result=42")
        with open(path) as f:
            line = f.read().strip()
        assert "LEAVE func" in line
        assert "result=42" in line


def test_action_writes_line():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.action("loop", "iteration 3 of 10")
        with open(path) as f:
            line = f.read().strip()
        assert "ACTION loop" in line


def test_footprint_writes_line():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.footprint("config", "loaded ok")
        with open(path) as f:
            line = f.read().strip()
        assert "MARK config" in line


def test_timestamps_present():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.enter("x")
        with open(path) as f:
            line = f.read().strip()
        assert line[0:4].isdigit()


def test_multiple_writes_append():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.enter("a")
        bp.leave("a")
        with open(path) as f:
            lines = f.read().strip().split("\n")
        assert len(lines) == 2


def test_carrying_can_be_empty():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.enter("noop")
        with open(path) as f:
            line = f.read().strip()
        assert line.endswith("|")


def test_full_flow():
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "test.log")
        bp.set_logfile(path)
        bp.enter("validate", "input=abc123")
        bp.action("validate", "checking length")
        bp.leave("validate", "valid=true")
        with open(path) as f:
            lines = f.read().strip().split("\n")
        assert len(lines) == 3
        assert "ENTER" in lines[0]
        assert "ACTION" in lines[1]
        assert "LEAVE" in lines[2]
