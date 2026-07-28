import { appendFileSync } from "node:fs";
import { env } from "node:process";

let logPath: string = env.BACKPACKER_LOG ?? "humanlog.txt";

export function setLogfile(path: string): void {
  logPath = path;
}

export function getLogfile(): string {
  return logPath;
}

function ts(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function write(line: string): void {
  appendFileSync(logPath, `${line}\n`, "utf-8");
}

export function enter(location: string, carrying = ""): void {
  write(`${ts()} ENTER ${location} | ${carrying}`);
}

export function action(location: string, doing: string): void {
  write(`${ts()} ACTION ${location} | ${doing}`);
}

export function leave(location: string, carrying = ""): void {
  write(`${ts()} LEAVE ${location} | ${carrying}`);
}

export function footprint(location: string, message: string): void {
  write(`${ts()} MARK ${location} | ${message}`);
}
