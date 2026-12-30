# Pooli

Pooli is a non-custodial USDT checkout for social-commerce sellers. A seller creates an order, shares `/p/{slug}`, and the buyer pays USDT to the seller's own wallet on TRON (TRC-20). BNB Smart Chain (BEP-20) support is in the codebase and stays off at checkout until `ENABLE_BSC_CHECKOUT=true`. Pooli never holds funds or private keys. The API and chain worker watch the chain, match the unique payable amount, and mark the order paid only after server-side verification.

Primary domain: `pooli.shop`

## Quick start

This sequence was run locally with Docker Compose, Go, and Node:

```bash
cp .env.example .env
docker compose up -d
go mod tidy
go run ./cmd/migrate up

# terminal 1
go run ./apps/api

# terminal 2
go run ./apps/chain-worker

# terminal 3
npm install
npm run dev --workspace=@pooli/web
```

Then:

- Web: http://localhost:3000
- API liveness: `GET http://localhost:8080/healthz`
- Ops: `GET http://localhost:8080/api/v1/ops/status`

`.env.example` keeps `ENABLE_CHAIN_SIMULATOR=true` and `ENABLE_BSC_WATCHER=false`. The chain worker exits if the simulator and the BSC mainnet watcher are both on.

Postgres comes from Compose (`pooli` / `pooli` on localhost:5432). Redis is started by Compose and is unused by the Go services today.

## Architecture

```
Merchant / buyer browser
        |
        v
   apps/web  (Next.js)
        |
        v
   apps/api  ---- PostgreSQL
        ^              ^
        |              |
 apps/chain-worker ----+
        |
   TRON / BSC RPC
```

- `apps/web` — merchant dashboard and public checkout
- `apps/api` — auth, orders, payment intents, webhooks, SSE
- `apps/chain-worker` — observe transfers, verify, match, expire quotes
- Matching uses a unique USDT amount reserved per destination, network, and token
- Production: self-hosted Docker Compose — see [`docs/self-hosting.md`](docs/self-hosting.md)

## Known limits

- Checkout matching is exact unique-amount matching. Nearby amounts go to review states; they are not auto-settled.
- Late exact transfers after reservation release can be linked as `LATE_PAYMENT` inside the reconcile window. They are not auto-settled.
- Wallet addresses are accepted after format checks. Signed ownership proofs are not required yet.
- CSRF middleware is not implemented. Session cookies are HTTP-only.
- `POST /api/v1/internal/simulate/chain-event` is open whenever `ENABLE_CHAIN_SIMULATOR=true`. Keep the simulator off outside local/CI.
- Instagram POST webhooks are processed only when `INSTAGRAM_APP_SECRET` is set and `X-Hub-Signature-256` matches.
- Telegram webhooks require `TELEGRAM_WEBHOOK_SECRET`.
- Phone OTP uses the mock SMS provider outside production. Production rejects mock OTP.
- BNB Chain checkout is gated by `ENABLE_BSC_CHECKOUT` (default false).
- Redis is present in Compose and unused by the Go services.

## Stack

- `apps/web` — Next.js PWA (merchant + public checkout)
- `apps/api` — Go HTTP API
- `apps/chain-worker` — Go chain observer / matcher
- PostgreSQL (Docker Compose; Redis is present but unused by Go services today)
- Production: self-hosted Docker Compose — see [`docs/self-hosting.md`](docs/self-hosting.md)

## Local payment simulation

With `ENABLE_CHAIN_SIMULATOR=true` (default in `.env.example`):

```bash
make simulate-pay PAYMENT_OPTION_ID=<option-uuid>
```

## Agent safety

Buyer follow-up drafts go through **propose → merchant confirm**, not direct send from the model. The MCP gateway exposes three tools (snapshot, propose, status); payment status is grounded on the Go API and drafts are linted server-side (for example, no “paid” wording while status is still `AWAITING_PAYMENT`).

- Integration guide: [`docs/agent-integration.md`](docs/agent-integration.md)
- Gateway threat model: [`apps/action-gateway/README.md`](apps/action-gateway/README.md)
- Deterministic eval set: [`evals/dataset/cases.yaml`](evals/dataset/cases.yaml) (`make evals`)

```bash
make evals          # 30+ gateway rule cases, no LLM
make verify-agent   # evals + gateway unit tests + sticky e2e
```

## Docs

- [Architecture](docs/architecture.md)
- [Agent integration (MCP)](docs/agent-integration.md)
- [Payment lifecycle](docs/payment-lifecycle.md)
- [Local development](docs/local-development.md)
- [Self-hosting](docs/self-hosting.md)
- [External services setup](docs/external-services-setup.md)
- [TRON mainnet pilot](docs/tron-mainnet-pilot.md)
- [Security](docs/security.md)
- [Implementation plan](docs/implementation-plan.md)
- [ADRs](docs/decisions/)

Ops (when deployed): `GET /api/v1/ops/status` on your API host

## Public identity

Marketing pages, imprint, and machine-readable footprint read from `apps/web/src/lib/site.ts`. Optional env: `NEXT_PUBLIC_GEMI_NUMBER`, `NEXT_PUBLIC_VAT_NUMBER`, `NEXT_PUBLIC_FOUNDING_YEAR`, `NEXT_PUBLIC_SITE_BUILD_DATE` (see `.env.example`).

External profiles to keep aligned manually: [LinkedIn company](https://www.linkedin.com/company/poolishop), founder LinkedIn, [GitHub repo](https://github.com/o-mid/pooli), [@PooliShopbot](https://t.me/PooliShopbot).

Public routes: `/`, `/about`, `/contact`, `/faq`, `/security`, `/privacy`, `/terms`, plus `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/humans.txt`, `/.well-known/security.txt`.

## MVP principles

- Non-custodial only — never store private keys
- Unique payable amount matching
- Server-side verification only can mark `PAID`
- SSE for live status updates
