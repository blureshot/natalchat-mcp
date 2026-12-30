# NatalChat Ephemeris MCP

Connect an MCP client to [NatalChat](https://natalchat.com/) via its [hosted MCP server](https://natalchat.com/en/mcp/) for read-only Swiss Ephemeris calculations. No API key is required.

## Connect

For Streamable HTTP, use https://natalchat.com/mcp directly. For a stdio client, clone this repository and use Node.js 20 or later. No runtime packages are required.

```json
{
  "mcpServers": {
    "natalchat": {
      "command": "node",
      "args": ["/absolute/path/to/natalchat-mcp/bin/natalchat-mcp.js"]
    }
  }
}
```

The bridge forwards requests to NatalChat over HTTPS. Birth dates, times and coordinates supplied to tools leave your computer. Only submit data you have permission to share. The server is stateless and returns JSON. The bridge handles requests sequentially and ignores notifications.

## Tools

- `calculate_natal_positions` returns planetary positions and houses.
- `get_current_transits` reports transits.
- `check_zodiac_compatibility` compares zodiac signs.
- `get_moon_phase` returns the Moon phase and lunar day.

Try asking your client for the current Moon phase. See the [server card](https://natalchat.com/.well-known/mcp/server-card.json) for input schemas.

## Verify

Run `node test/check-remote.mjs` from the repository root to test initialize and tools/list over stdio. This requires internet access. With Bun installed, run `bun install`, `bun run typecheck` and `bun test`.

The MIT license covers this bridge. The hosted service and Swiss Ephemeris are separate.
