import backpacker as bp


def divide(a: float, b: float) -> float:
    bp.enter("divide", f"a={a}, b={b}")
    result = a / b
    bp.leave("divide", f"result={result}")
    return result


divide(10, 2)
divide(9, 3)
