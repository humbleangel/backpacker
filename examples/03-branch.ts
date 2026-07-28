import { enter, leave } from "../src/index.js";

function classify(score: number): string {
  enter("classify", `score=${score}`);
  if (score >= 90) {
    leave("classify", "branch=high, grade=A");
    return "A";
  } else if (score >= 70) {
    leave("classify", "branch=mid, grade=B");
    return "B";
  } else {
    leave("classify", "branch=low, grade=F");
    return "F";
  }
}

classify(95);
classify(72);
classify(40);
