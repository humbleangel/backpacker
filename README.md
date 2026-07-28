# Backpacker

**A debugging strategy built on one dumb, repeatable gesture.**

You imagine a little traveler — the **backpacker** — who shows up at a spot in your code, looks around, and moves on. When he arrives he is carrying something (the inputs, the state, the arguments). While he is there he watches one action happen. When he leaves he is carrying something else (the result, the new state). Every arrival, every watch, and every departure gets written as a short, timestamped, human-language line into a single plain text file.

That's the whole thing. No framework. No server. No config format. No profiler. No tracer. Just a file where you dump short human sentences that trace your program's logic walk.

---

## Install

```bash
npm install backpacker
```

Or just copy `src/core.ts` — it's a single file with zero runtime dependencies.

```bash
git clone https://github.com/humbleangel/backpacker.git
```

---

## Usage

```typescript
import { enter, leave } from "backpacker";

function divide(a: number, b: number): number {
  enter("divide", `a=${a}, b=${b}`);
  const result = a / b;
  leave("divide", `result=${result}`);
  return result;
}

divide(10, 2);
```

Run once. Open `humanlog.txt`:

```
2026-07-27 21:30:00 ENTER divide | a=10, b=2
2026-07-27 21:30:00 LEAVE divide | result=5
```

You just watched the backpacker walk through your function.

---

## The three notes

| Note | When | Example |
|------|------|---------|
| `enter(location, carrying?)` | The instant the backpacker arrives. | `ENTER validate_input \| raw_text=hello` |
| `action(location, doing)` | Mid-way, if something is worth saying. Optional. | `ACTION validate_input \| trimming whitespace` |
| `leave(location, carrying?)` | The instant the backpacker leaves. | `LEAVE validate_input \| text=hello` |

For trivial pieces — a one-liner, a module load, a config parse — use a single footprint:

```typescript
import { footprint } from "backpacker";

footprint("config loaded", "config.json parsed OK");
```

---

## Why it's called a backpacker and not a logger

A normal logger records what the program *chooses* to report, usually at a coarse level, usually in a format a machine parses. The backpacker is **dense and everywhere**. You drop notes at *a lot* of points — not just the important ones, but the boring ones too — so that when you later read `humanlog.txt` you *see the logic walking* as a narrative written in words a person understands.

The notes are hard-coded into the source at the points they describe. The note belongs to the spot. The spot explains itself.

---

## What it covers

| Code piece | Shape |
|-----------|-------|
| Function | `enter(arguments) → leave(return value)` |
| Loop | `enter(size) → action(progress) → leave(final count)` |
| Branch | `enter(condition) → leave(branch taken)` |
| I/O call | `enter(path/query) → action(bytes/status) → leave(response/error)` |
| State mutation | `enter(old value) → leave(new value)` |
| Async boundary | `enter(what awaited) → leave(resolved value)` |
| Callback/event | `enter(event+payload) → leave(handler done)` |
| Module/conf load | `enter(file) → leave(parsed or error)` |
| Lock/critical section | `enter(lock id) → leave(acquired/released)` |
| Error path | `enter(risky op) → leave(caught/rethrown/recovered)` |

---

## Non-intrusive by design

A backpacker note is a single append to a text file and nothing else. It does not alter variables, does not branch, does not sleep, does not talk to the network. The program runs exactly as it would without the notes.

Because the write is cheap and the notes are plain text, you can afford to be generous. The more spots that explain themselves, the fewer places a bug can hide.

---

## Configuration

Set the log file path via environment variable or code:

```typescript
import { setLogfile } from "backpacker";

setLogfile("/path/to/my/log.txt");
```

```bash
export BACKPACKER_LOG=/path/to/my/log.txt
```

Defaults to `humanlog.txt` in the current working directory.

---

## Thread safety

`appendFileSync` on a single file is atomic for small writes on POSIX and Windows. Safe to call from concurrent async tasks and worker threads.

---

## Examples

```
examples/
├── 01-basic-function.ts      # Function entry/exit
├── 02-loop.ts                 # Iteration with progress
├── 03-branch.ts               # Conditional branches
├── 04-io-operation.ts         # File I/O with error handling
├── 05-async.ts                # Async await boundaries
└── 06-state-mutation.ts       # Variable reassignment
```

Run any example:

```bash
npx tsx examples/01-basic-function.ts
cat humanlog.txt
```

---

## Output format

Every line follows the same pattern:

```
YYYY-MM-DD HH:MM:SS <STAGE> <location> | <message>
```

Where `<STAGE>` is one of `ENTER`, `ACTION`, `LEAVE`, or `MARK`.

No structured data, no JSON, no machine-first format. Just a story you read top to bottom.

---

## Philosophy

Plenty of tools observe programs. Profilers measure time. Tracers collect spans. Loggers record chosen events. None ask you to carpet the source with short, hard-coded, human-language notes at every enter, every exit, and every action, then read the result as a narrative.

Backpacker treats the verbose log not as a machine artifact but as a **first-class debugging surface** that a person reads directly. That is the whole novelty: a lot of tiny, non-intrusive, plain-word footprints, so the logic becomes something you can simply *see walking*.

The name carries meaning: the backpack is what the traveler carries. The journey is the debug.

---

## Non-goals

- Not a replacement for structured logging in production
- Not a profiler or metrics collector
- Not a distributed tracing system
- Not a framework you build abstractions on top of

Backpacker exists for *one* thing: when you are deep in a bug, and you need to *see* the path through the code in human words. Everything else is someone else's job.

---

## Development

```bash
npm install
npm test
npm run build
```

---

## License

MIT
