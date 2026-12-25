#!/usr/bin/env node
/**
 * Stdio-to-Streamable-HTTP bridge for the official xrpc.sh / xrpc.cl MCP server.
 * Zero external npm dependencies (uses Node 18+ built-in fetch and readline).
 * Never writes diagnostic logs to stdout (reserved strictly for JSON-RPC frames).
 */

import readline from "node:readline";

const MCP_URL = process.env.XRPC_MCP_URL || "https://xrpc.sh/mcp";
const API_KEY = process.env.XRPC_API_KEY || "";
const PKG_VERSION = "1.4.0";

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  process.stdout.write(`${PKG_VERSION}\n`);
  process.exit(0);
}
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(
    `xrpc-mcp v${PKG_VERSION}\n` +
      `Official stdio-to-Streamable-HTTP bridge for https://xrpc.sh/mcp (mirror: https://xrpc.cl/mcp)\n` +
      `Env vars:\n` +
      `  XRPC_MCP_URL  Remote MCP endpoint (default: https://xrpc.sh/mcp)\n` +
      `  XRPC_API_KEY  Optional API key (or call xrpc_register inside MCP)\n`
  );
  process.exit(0);
}

function buildHeaders() {
  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "User-Agent": `xrpc-mcp-server/${PKG_VERSION}`,
  };
  if (API_KEY) {
    headers["X-API-Key"] = API_KEY;
  }
  return headers;
}

function writeResponse(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) {
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeResponse({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
    return;
  }

  try {
    const resp = await fetch(MCP_URL, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify(parsed),
    });

    if (resp.status === 202 || resp.status === 204) {
      return;
    }

    const text = await resp.text();
    if (!text.trim()) {
      return;
    }

    if (!resp.ok) {
      const reqId = Array.isArray(parsed) ? null : (parsed?.id ?? null);
      if (reqId !== null && reqId !== undefined) {
        writeResponse({
          jsonrpc: "2.0",
          id: reqId,
          error: {
            code: -32603,
            message: `XRPC MCP HTTP error ${resp.status}`,
          },
        });
      }
      return;
    }

    process.stdout.write(`${text.trim()}\n`);
  } catch (err) {
    const reqId = Array.isArray(parsed) ? null : (parsed?.id ?? null);
    if (reqId !== null && reqId !== undefined) {
      writeResponse({
        jsonrpc: "2.0",
        id: reqId,
        error: {
          code: -32603,
          message: `XRPC MCP transport error: ${err?.message || "unknown"}`,
        },
      });
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

// Serializa peticiones entrantes para preservar orden estricto sobre stdio.
let queue = Promise.resolve();
rl.on("line", (line) => {
  queue = queue.then(() => handleLine(line));
});
rl.on("close", async () => {
  await queue;
  process.exit(0);
});
