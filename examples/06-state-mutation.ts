import { enter, leave, footprint } from "../src/index.js";

class Counter {
  value = 0;

  increment(amount = 1): void {
    enter("increment", `old=${this.value}, amount=${amount}`);
    this.value += amount;
    leave("increment", `new=${this.value}`);
  }
}

const c = new Counter();
footprint("Counter created", "value=0");
c.increment();
c.increment(5);
footprint("Counter final", `value=${c.value}`);
