import backpacker as bp


def classify(score: int) -> str:
    bp.enter("classify", f"score={score}")
    if score >= 90:
        bp.leave("classify", "branch=high, grade=A")
        return "A"
    elif score >= 70:
        bp.leave("classify", "branch=mid, grade=B")
        return "B"
    else:
        bp.leave("classify", "branch=low, grade=F")
        return "F"


classify(95)
classify(72)
classify(40)
