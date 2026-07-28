# Backpacker

## The core idea, in plain words

Backpacker is a debugging strategy built on one dumb, repeatable gesture.

You imagine a little traveler — the **backpacker** — who shows up at a spot in
your code, looks around, and moves on. When he arrives he is carrying
something (the inputs, the state, the arguments). While he is there he watches
one action happen. When he leaves he is carrying something else (the result,
the new state). The whole point is to make that arrival, that watching, and
that leaving **visible to a human being** by writing a short, timestamped note
about each of the three moments into a single plain text file and with spots mapped on all points of code you have a proofed logic walk readable in human language.

That is the entire strategy. There is no framework, no server, no configuration
format, no sampling, no profiler, no tracer. There is only a file where you
dump short human sentences that say: *here the backpacker entered, here is what
he saw, here he left with this.*

## The three entries

Every piece you care about gets up to three notes. You do not need a special
vocabulary — you just describe what is true at each moment.

- **BEFORE** — written the instant the backpacker arrives. You note what he is
  carrying: the parameters handed in, the value of the variable about to
  change, the condition about to be tested, the file about to be opened. This
  is the "world as it was" snapshot. This is NOT optional. It will be formated like "Timestamp:ENTERING:codepiece named well described:BRINGING: optional paramaters coming to serve the function" (in this example a function, but can be any other type of code piece)

- **DURING** — written while the action is happening, if there is something
  worth saying mid-way. This is optional. For a simple piece there is nothing
  to say in the middle, so you skip it. For a complex piece — say a network
  call or a long loop — you might note "sent 4096 bytes" or "iteration 50 of
  1000" so the reader can see the action progressing. It will be formated like "Timestamp:ACTION:codepiece action in a verb form is possible :COMBINED: with parameters or other things in a coerent manner for human language. (in this example COMBINED must be replaced by the proper case depending of the type of the piece of code)


- **AFTER** — written the instant the backpacker leaves. You note what he is
  carrying now: the return value, the mutated variable, which branch was taken,
  the error that was caught. This is the "world as it is now" snapshot. This is NOT optional. It will be formated like "Timestamp:LEAVING:codepiece named well described:CARRYING: optional pieces properly named coming as outputs of the function" (in this example a function, but can be any other type of code piece)

Each note is stupidly simple. It is one line of text: a timestamp, a label
saying which of the three moments it is, a short name for the spot in the code,
and a sentence in plain language about what is true there. Nothing more.

## Why it is called a backpacker and not a logger

A normal logger is meant for operators — it records events the program *chooses*
to report, usually at a coarse level, often in a format a machine parses.

The backpacker purporsse violate the efficiency side to get  real proof no matter how much resources is using for it. 
it can carry a comment : to be removed later, backpacker debug line

The backpacker is different on purpose. He is dense and he is everywhere. The
idea is to drop these notes at **a lot of points** — not just the important
ones, but the boring ones too — so that when you later read the file you can
*see the logic walking*. You are not looking for one event; you are reading a
narrative of the program's actual path, written in words a person understands,
with every piece named and explained by the note you left there.

This is why the notes are hard-coded into the source at the points they
describe, rather than emitted by some central machinery. The note belongs to
the spot. The spot explains itself.

## Every piece, not just functions

The first example people reach for is a function: the backpacker arrives with
the arguments, watches the body, leaves with the return value. But a codebase
is made of many other kinds of pieces, and the same three-note shape fits all
of them. The moment you suspect a piece might be where a bug hides, you treat
it as a backpacker stop.

- A **loop** is a piece: note the start index and the size of what you are
  iterating before, note how far you have gotten during if it is long, note the
  final count after.

- A **branch** is a piece: note the value of the condition before, note which
  way it went after. Two lines is enough; there is no middle worth writing.

- An **input/output action** — a file read, a network send, a database query —
  is a piece: note the path or the query before, note bytes or status during,
  note the response or the error code after.

- An **object's birth and death** is a piece: note the constructor arguments
  when it is created, note that destruction finished when it is gone.

- A **state mutation** — a variable being reassigned — is a piece: note the old
  value before, the new value after.

- An **async boundary** — the moment you await something — is a piece: note
  what you are waiting on before, note what it resolved to after.

- A **callback or event handler** is a piece: note the event name and its
  payload when it fires, note that the handler finished after.

- A **module or configuration load** is a piece: note the file being loaded
  before, note that it parsed cleanly after.

- A **lock or critical section** is a piece: note the lock identity before,
  note that it was acquired or released after.

- An **error path** is a piece: note the risky operation before, note whether
  it was caught, rethrown, or recovered after.

For each of these the location string is just a human-readable name for the
spot — the file and line, or the file and function, or the file and "loop
number three" — whatever lets you find that exact place in the source when you
are reading the log.

## Right-sizing the notes

You do not force three lines onto everything. You match the number of notes to
how much there is to say:

- A **complex piece** — a function with side effects, an I/O call, a long loop
  — gets three notes: before, during, after.

- A **simple piece** — a branch, a state mutation, a lock — gets two notes:
  before and after is plenty.

- A **trivial piece** — a one-line init, a module that loaded — gets **one**
  note, just a timestamped marker so you know for certain it ran.

The only hard rule is this: if you care whether a piece executed, leave at
least one timestamped note there. That single line is the backpacker's
footprint, and it is enough to prove the path was taken.

## Non-intrusive by design

The notes must not change how the program behaves. A backpacker note is a
write to a text file and nothing else. It does not alter variables, does not
branch, does not sleep, does not talk to the network. The program runs exactly
as it would without the notes; the only difference is that a sentence gets
appended to a file. This is what makes it safe to leave these notes in places
that are hard to observe any other way, and safe to have a *lot* of them.

Because the notes are plain text and the write is cheap, you can afford to be
generous. The strategy explicitly wants a **lot ton** of them — the more spots
that explain themselves, the fewer places a bug can hide unseen.

## The one file

Everything lands in a single file, conventionally called `humanlog.txt`. One
file, one format, one place to look. When something misbehaves you run the
program once, then open that file and read it top to bottom like a story. The
timestamps let you see the order things actually happened. The location names
let you jump from any line straight to the source. The plain-language sentences
let you understand what each piece was doing without decoding symbols or
stack traces.

## How you actually use it

1. Pick the piece or pieces you suspect — a function, a loop, a branch, an I/O
   call, whatever.
2. Drop a note before it, and if it is not trivial, a note during and after it.
   Write the notes in words a teammate would understand.
3. Run the program once, normally.
4. Open `humanlog.txt`.
5. Read it from the top. You will see the backpacker walking through your code,
   each piece named and explained by the note you left there. The bug is
   usually visible as the moment where the story stops making sense — a before
   that does not match its after, a branch that went the wrong way, an after
   that never arrived.

## Why this has no real precedent

Plenty of tools observe programs. Profilers measure time. Tracers collect
spans. Loggers record chosen events. None of them ask you to carpet the source
with short, hard-coded, human-language notes at every enter, every exit, and
every action, then read the result as a narrative. Backpacker treats the
verbose log not as a machine artifact but as a **first-class debugging
surface** that a person reads directly. That is the whole novelty: a lot ton of
tiny, non-intrusive, plain-word footprints, so the logic becomes something you
can simply *see walking*. (worth note: the name voyager was considered, but in essence we are the traveller) the backpack add meaning to the journey.

## The one rule, restated

Every entry is stupidly simple and non-intrusive. One file. One line per note.
A timestamp, a stage, a location, a sentence. Before, during, after — as many
of the three as the piece deserves, never fewer than one. That is backpacker.
Simple and working.
