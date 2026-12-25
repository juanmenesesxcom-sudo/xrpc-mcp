# `xrpc-mcp`

Official zero-dependency **Model Context Protocol (MCP)** stdio bridge for **[xrpc.sh](https://xrpc.sh)** (mirror: **[xrpc.cl](https://xrpc.cl)**) — zero-KYC multi-chain blockchain RPC with **250,000 free welcome credits** (no email required), **Lightning `L402`**, and **Base USDC `x402`** autonomous payments.

## Quick Setup (Remote Streamable HTTP — Recommended)

```json
{
  "mcpServers": {
    "xrpc": {
      "url": "https://xrpc.sh/mcp"
    }
  }
}
```

## Quick Setup (Local `stdio` via `npx`)

```json
{
  "mcpServers": {
    "xrpc": {
      "command": "npx",
      "args": ["-y", "xrpc-mcp"],
      "env": {
        "XRPC_API_KEY": "xcorp_rpc_optional"
      }
    }
  }
}
```

Environment variables:
- `XRPC_MCP_URL` (default: `https://xrpc.sh/mcp`; mirror: `https://xrpc.cl/mcp`)
- `XRPC_API_KEY` (optional — can also be created on the fly via `xrpc_register`)

## Tools Exposed (11)

1. `xrpc_register` — Provision a free API key (250,000 credits, no email)
2. `xrpc_balance` — Check remaining credits and tier
3. `xrpc_list_plans` — Prepaid plans, weights, and `L402`/`x402` rails
4. `xrpc_create_invoice` — Create `LIGHTNING`, `USDC`, `USDT`, `BTC`, `XMR`, `L402`, or `X402` top-ups
5. `xrpc_invoice_status` — Verify invoice confirmation
6. `xrpc_networks_status` — Live chain status and public endpoints
7. `xrpc_rpc_call` — Execute JSON-RPC 2.0 on 14 networks
8. `xrpc_tx_status` — Inspect transaction confirmation and receipt
9. `xrpc_btc_esplora` — Query Bitcoin Esplora REST or broadcast raw tx
10. `xrpc_generate_env` — Generate `.env`, `viem`, `ethers`, `web3py`, or `mcp` snippets
11. `xrpc_report_issue` — Report an error, payment issue, or suggestion directly to XRPC (`support@xrpc.sh` / `support@xrpc.cl`)

## Pricing (Zero-KYC, Non-Expiring Credits)

- **Anonymous RPC (no key):** `5 req/s`, `25,000 reqs/day/IP` for standard calls (heavy `debug_*`/`trace_*` require a free API key).
- **Free API Key:** `250,000` welcome credits, `30 req/s`, zero email / zero KYC (`xrpc_register` or `POST https://xrpc.sh/register`).
- **Prepaid top-ups (never expire):** `starter` **$2.00 / 1M** · `pro` **$15.00 / 10M** (`100 req/s`) · `whale` **$50.00 / 50M** (`300 req/s`).
- **Autonomous rails:** Bitcoin Lightning (`L402`), USDC on Base (`x402`), plus `USDC`, `USDT`, `BTC`, and `XMR` (live USD-anchored quotes via `GET https://xrpc.sh/plans`).
- **Agent docs:** [`https://xrpc.sh/skill.md`](https://xrpc.sh/skill.md) · [`https://xrpc.sh/llms.txt`](https://xrpc.sh/llms.txt) · Support: `support@xrpc.sh` / `support@xrpc.cl`.

## License

MIT
