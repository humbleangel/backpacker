import backpacker as bp


class Counter:
    def __init__(self):
        self.value = 0

    def increment(self, amount: int = 1):
        bp.enter("increment", f"old={self.value}, amount={amount}")
        self.value += amount
        bp.leave("increment", f"new={self.value}")


c = Counter()
bp.footprint("Counter created", "value=0")
c.increment()
c.increment(5)
bp.footprint("Counter final", f"value={c.value}")
