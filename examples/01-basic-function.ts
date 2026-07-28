import { enter, leave } from "../src/index.js";

function divide(a: number, b: number): number {
  enter("divide", `a=${a}, b=${b}`);
  const result = a / b;
  leave("divide", `result=${result}`);
  return result;
}

divide(10, 2);
divide(9, 3);
