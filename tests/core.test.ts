import { test } from "node:test";
import { strict as assert } from "node:assert";
import { mkdtempSync, readFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import * as bp from "../src/core.ts";

function setup(): string {
  const tmp = mkdtempSync(join(tmpdir(), "bp-"));
  const path = join(tmp, "test.log");
  bp.setLogfile(path);
  return tmp;
}

function teardown(tmp: string): void {
  rmSync(tmp, { recursive: true, force: true });
}

test("write creates the file", () => {
  const tmp = setup();
  try {
    bp.enter("test", "hello");
    assert.ok(existsSync(bp.getLogfile()));
  } finally { teardown(tmp); }
});

test("enter writes ENTER line", () => {
  const tmp = setup();
  try {
    bp.enter("func", "x=1");
    const line = readFileSync(bp.getLogfile(), "utf-8").trim();
    assert.match(line, /ENTER func \| x=1/);
  } finally { teardown(tmp); }
});

test("leave writes LEAVE line", () => {
  const tmp = setup();
  try {
    bp.leave("func", "result=42");
    const line = readFileSync(bp.getLogfile(), "utf-8").trim();
    assert.match(line, /LEAVE func \| result=42/);
  } finally { teardown(tmp); }
});

test("action writes ACTION line", () => {
  const tmp = setup();
  try {
    bp.action("loop", "iteration 3 of 10");
    const line = readFileSync(bp.getLogfile(), "utf-8").trim();
    assert.match(line, /ACTION loop \| iteration 3 of 10/);
  } finally { teardown(tmp); }
});

test("footprint writes MARK line", () => {
  const tmp = setup();
  try {
    bp.footprint("config", "loaded ok");
    const line = readFileSync(bp.getLogfile(), "utf-8").trim();
    assert.match(line, /MARK config \| loaded ok/);
  } finally { teardown(tmp); }
});

test("timestamps present", () => {
  const tmp = setup();
  try {
    bp.enter("x");
    const line = readFileSync(bp.getLogfile(), "utf-8").trim();
    assert.match(line, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} ENTER/);
  } finally { teardown(tmp); }
});

test("multiple writes append", () => {
  const tmp = setup();
  try {
    bp.enter("a");
    bp.leave("a");
    const lines = readFileSync(bp.getLogfile(), "utf-8").trim().split("\n");
    assert.equal(lines.length, 2);
  } finally { teardown(tmp); }
});

test("carrying can be empty", () => {
  const tmp = setup();
  try {
    bp.enter("noop");
    const line = readFileSync(bp.getLogfile(), "utf-8").trim();
    assert.ok(line.endsWith("|"));
  } finally { teardown(tmp); }
});

test("full flow: enter, action, leave", () => {
  const tmp = setup();
  try {
    bp.enter("validate", "input=abc123");
    bp.action("validate", "checking length");
    bp.leave("validate", "valid=true");
    const lines = readFileSync(bp.getLogfile(), "utf-8").trim().split("\n");
    assert.equal(lines.length, 3);
    assert.match(lines[0], /ENTER/);
    assert.match(lines[1], /ACTION/);
    assert.match(lines[2], /LEAVE/);
  } finally { teardown(tmp); }
});
