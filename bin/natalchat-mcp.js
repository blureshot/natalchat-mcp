#!/usr/bin/env node
import { createInterface } from "node:readline";

const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const line of lines) {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    console.log(JSON.stringify({ jsonrpc:"2.0", id:null, error:{code:-32700, message:"Parse error"} }));
    continue;
  }
  if (!request || typeof request.method !== "string" || request.id === undefined) continue;
  try {
    const response = await fetch("https://natalchat.com/mcp", {
      method: "POST",
      headers: {"Content-Type":"application/json", Accept:"application/json, text/event-stream"},
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const reply = await response.json();
    if (reply.id !== request.id || reply.jsonrpc !== "2.0") throw new Error("Invalid reply");
    console.log(JSON.stringify(reply));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    console.log(JSON.stringify({jsonrpc:"2.0", id:request.id, error:{code:-32000, message}}));
  }
}
