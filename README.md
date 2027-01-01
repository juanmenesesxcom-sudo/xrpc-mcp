# `xrpc-mcp`

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/juanmenesesxcom-sudo/xrpc-mcp)
[![xrpc-mcp MCP server](https://glama.ai/mcp/servers/@juanmenesesxcom-sudo/xrpc-mcp/badges/score.svg)](https://glama.ai/mcp/servers/@juanmenesesxcom-sudo/xrpc-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-juanmenesesxcom-sudo-xrpc-mcp-7d520bec/badge.svg)](https://www.tensorblock.co/mcp/servers/github-juanmenesesxcom-sudo-xrpc-mcp-7d520bec)

Official zero-dependency **Model Context Protocol (MCP)** stdio bridge for **[xrpc.sh](https://xrpc.sh)** (mirror: **[xrpc.cl](https://xrpc.cl)**) — zero-KYC multi-chain blockchain RPC (**15 networks**) with **24 MCP tools**, **Indexed Multichain Explorers** ([scan.xrpc.sh](https://scan.xrpc.sh) Optimism · [scan-avax.xrpc.sh](https://scan-avax.xrpc.sh) Avalanche C-Chain · [scan-arb.xrpc.sh](https://scan-arb.xrpc.sh) Arbitrum One · [scan-base.xrpc.sh](https://scan-base.xrpc.sh) Base), **250,000 free welcome credits** (no email required), **Bot Suite Pro** (Smart Gas Oracle, Anti-MEV, Multi-Tx Bundles, Anti-Honeypot Scanner), **Webhooks Pro**, **Lightning `L402`**, and **Base USDC `x402`** autonomous payments.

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
- `XRPC_API_KEY` (optional — can also be provisioned on the fly via `xrpc_register`)

CLI flags:
- `--version` / `-v` — Print bridge version (`1.5.3`)
- `--help` / `-h` — Print usage and environment variables

## Tools Exposed (24)

### Core RPC, Bitcoin & Onboarding
1. `xrpc_register` — Provision a free API key (250,000 credits, 10 req/s trial tier, zero email, zero KYC)
2. `xrpc_balance` — Check remaining credits, tier, and served request count
3. `xrpc_list_plans` — Prepaid plans, live USD-anchored quotes, credit weights, and `L402`/`x402` rails
4. `xrpc_create_invoice` — Create `LIGHTNING`, `USDC`, `USDT`, `BTC`, `XMR`, `L402`, or `X402` top-ups
5. `xrpc_invoice_status` — Verify invoice settlement status
6. `xrpc_networks_status` — Live chain status, block heights, and public endpoints
7. `xrpc_rpc_call` — Execute JSON-RPC 2.0 across 14 chains (including Ethereum archive `debug_*`/`trace_*`)
8. `xrpc_tx_status` — Inspect transaction confirmation and receipt
9. `xrpc_btc_esplora` — Query Bitcoin Esplora REST or broadcast raw transaction hex
10. `xrpc_generate_env` — Generate `.env`, `viem`, `ethers`, `web3py`, or `mcp` snippets
11. `xrpc_report_issue` — Report an error, payment issue, or suggestion directly (`X-Request-ID`)

### Security, Simulation & Anti-Drainer
12. `xrpc_simulate_tx` — Pre-sign EVM simulation + Anti-Drainer + OFAC sanctions check (`50` cr; `75` with trace)
13. `xrpc_audit_address` — Screen EVM or Bitcoin address against sanctions, mixer, and drainer registries (`25` cr)

### Real-Time HMAC-SHA256 Webhooks Pro
14. `xrpc_webhook_subscribe` — Subscribe EVM address for `native_transfer`, `erc20_transfer`, and `approval` events (`50` cr/delivery)
15. `xrpc_webhook_list` — List webhook subscriptions and delivery counts
16. `xrpc_webhook_test` — Send a signed `xrpc_test_ping` verification callback
17. `xrpc_webhook_delete` — Delete a webhook subscription by `subscription_id`

### Bot Suite Pro (Gas, Anti-MEV, Bundles & Anti-Honeypot)
18. `xrpc_simulate_bundle` — Simulate 1..10 chained EVM txs with `state_overrides` and net PnL (`100` cr)
19. `xrpc_check_token` — Live DEX V2 `buy -> approve -> sell` honeypot & tax % scanner + bytecode risk + OFAC (`100` cr)
20. `xrpc_gas_oracle` — Real-time sub-gwei EIP-1559/legacy EVM gas tiers & Bitcoin `sat/vB` fees (**free, `0` cr**)
21. `xrpc_send_protected_tx` — Multi-chain Anti-MEV private builders/sequencers + optional `tx_preview` Anti-Drainer gate (`25` / `75` cr)

### XRPC Explorers & Indexed Multichain API (`scan.xrpc.sh`, `scan-avax.xrpc.sh`, `scan-arb.xrpc.sh`, `scan-base.xrpc.sh`)
22. `xrpc_indexed_wallet_summary` — Indexed wallet overview (`optimism`, `avalanche`, `arbitrum`, `base`): native balance, contract/verified flags, tx & token transfer counts (`15` cr)
23. `xrpc_indexed_tx_details` — Decoded transaction details, internal transactions, token transfers, and event logs (`15` cr)
24. `xrpc_indexed_token_transfers` — Paginated ERC-20, ERC-721, and ERC-1155 token transfers for an address (`20` cr)

## Pricing (Zero-KYC, Non-Expiring Credits)

- **Anonymous RPC (no key):** `3 req/s` (burst `6`), `2,500 reqs/day/IP` for standard calls (heavy `debug_*`/`trace_*` require a free API key).
- **Free API Key (`trial`):** `250,000` welcome credits, `10 req/s` (burst `15`), zero email / zero KYC (`xrpc_register` or `POST https://xrpc.sh/register`).
- **1-Step Zero-Key Guest Invoice:** `xrpc_create_invoice` (or `POST https://xrpc.sh/invoice/create`) works **without** an API key and returns `provisioned_api_key` (`0` initial credits, activates automatically upon payment).
- **Prepaid top-ups (never expire):** `micro` **$0.25 / 100k** (`30 req/s`) · `starter` **$2.00 / 1M** (`30 req/s`) · `pro` **$15.00 / 10M** (`100 req/s`) · `whale` **$50.00 / 50M** (`300 req/s`).
- **Autonomous rails & auto-topup:** Bitcoin Lightning (`L402`), USDC on Base (**`x402 v2`** `PAYMENT-REQUIRED` + v1-compatible `X-PAYMENT-REQUIRED`, Bazaar catalog `GET https://xrpc.sh/discovery/resources`), plus `USDC`, `USDT`, `BTC`, and `XMR` (live USD-anchored quotes via `GET https://xrpc.sh/plans`). When balance drops low, responses include `X-Credits-Low: true` and `X-Topup-Url` pointing to `GET https://xrpc.sh/pay/x402/requirements?package=micro` so agents can self-fund without downtime or free-tier IP cooldown.

### Core Architecture Note
Self-hosted bare-metal full/archive nodes power core EVM, L2, Bitcoin, and Monero networks; additional chains use resilient multi-provider routing where applicable. No email, no OAuth, zero KYC.

## Glama MCP Server Listing

You can inspect `xrpc-mcp` on [Glama MCP Servers](https://glama.ai/mcp/servers/@juanmenesesxcom-sudo/xrpc-mcp) before installing it:

- browse all 24 tools and check the server's quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## Discovery & Documentation

- Explorers (Free UI): [`https://scan.xrpc.sh`](https://scan.xrpc.sh) (Optimism) · [`https://scan-avax.xrpc.sh`](https://scan-avax.xrpc.sh) (Avalanche C-Chain) · [`https://scan-arb.xrpc.sh`](https://scan-arb.xrpc.sh) (Arbitrum One) · [`https://scan-base.xrpc.sh`](https://scan-base.xrpc.sh) (Base)
- x402 v2 Bazaar Catalog: [`https://xrpc.sh/discovery/resources`](https://xrpc.sh/discovery/resources)
- Agent Skill (Markdown): [`https://xrpc.sh/skill.md`](https://xrpc.sh/skill.md)
- LLMs Guide (Full): [`https://xrpc.sh/llms-full.txt`](https://xrpc.sh/llms-full.txt)
- LLMs Summary: [`https://xrpc.sh/llms.txt`](https://xrpc.sh/llms.txt)
- MCP Server Card: [`https://xrpc.sh/.well-known/mcp/server-card.json`](https://xrpc.sh/.well-known/mcp/server-card.json)
- A2A Agent Card: [`https://xrpc.sh/.well-known/agent-card.json`](https://xrpc.sh/.well-known/agent-card.json)
- OpenAPI 3.x: [`https://xrpc.sh/openapi.json`](https://xrpc.sh/openapi.json)
- Support: `support@xrpc.sh` / `support@xrpc.cl`

## License

MIT
