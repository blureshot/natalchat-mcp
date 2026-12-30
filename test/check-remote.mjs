import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
const input = [
  {id:1,method:"initialize",params:{protocolVersion:"2025-06-18",capabilities:{},clientInfo:{name:"bridge-test",version:"1.0.0"}}},
  {method:"notifications/initialized"},
  {id:2,method:"tools/list",params:{}}
].map(request => JSON.stringify({jsonrpc:"2.0",...request})).join("\n")+"\n";
const output = execFileSync(process.execPath, ["bin/natalchat-mcp.js"], {input,encoding:"utf8"});
const replies = output.trim().split("\n").map(line => JSON.parse(line));
assert.deepEqual(replies.map(r => r.id),[1,2],output);
assert.equal(replies[0].result?.serverInfo.name,"natalchat-ephemeris",output);
const tools = replies[1].result.tools;
/** @param {{name:string}} tool */
function nameOf(tool) { return tool.name; }
const names = tools.map(nameOf);
for (const name of ["calculate_natal_positions","get_current_transits","check_zodiac_compatibility","get_moon_phase"]) assert.ok(names.includes(name),name);
console.log("initialize OK, tools/list OK:", names.join(", "));
