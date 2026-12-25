# Top 50 B2B SaaS Pricing, Auto-Renewal & `llms.txt` AI-Readiness Dataset (JSON + CSV)

> **Free Sample ($0+ PWYW) + $9 1-Click Starter Pack**: Grab the free [$0+ Freelance Billing & Scope Shield Notion OS (Gumroad)](https://9062378722276.gumroad.com/l/2027-freelance-billing-scope-shield-notion-os?utm_source=github_readme) or unlock the full [$9 Founder Quick-Start Compliance Starter Pack (Creem)](https://www.creem.io/product/prod_4PLpRylHKkJvatLkeJQiUX?utm_source=github_readme).

> **Founder Quick-Start Compliance Starter Pack ($9 on Gumroad)**: Prefer 1-click templates, checklists, and pre-built audit sheets? Grab the [$9 Starter Pack on Gumroad](https://9062378722276.gumroad.com/l/2027-founder-quickstart-compliance-starter-pack) or explore zero-upload tools at [TryOurAITools](https://tryouraitools.com/kit/?utm_source=github&utm_medium=readme&utm_campaign=exp1).

<!-- TOP_CHECKOUT_BAR_V1 -->
> **Try Live in 3 Seconds (Zero Login, 50-Domain JSON Sample):** `curl -sS https://pricing-api.tryouraitools.com/v1/feed/sample` | [API Portal & Postman Collection](https://pricing-api.tryouraitools.com/claim?utm_source=github&utm_medium=readme_top&utm_campaign=b2b-saas-pricing-llms-txt-dataset)
> **1-Click Production Keys (Instant Creem Checkout):** [**$9 Starter Pass**](https://www.creem.io/product/prod_2yrRHr0OZdowtBmDmryynL) | [**Claim API Key & Plans ($99/mo+)**](https://pricing-api.tryouraitools.com/claim?utm_source=github&utm_medium=readme_top&utm_campaign=b2b-saas-pricing-llms-txt-dataset) | [**$499/yr Agency Pro (All Vaults + Scale API)**](https://www.creem.io/product/prod_2F40OK7wnPEyt60UpleMal)
<!-- /TOP_CHECKOUT_BAR_V1 -->


Open-source live snapshot of **50 leading B2B SaaS domains** audited across 6 public endpoints (`/`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/pricing`, `/terms`), powered by the **Live B2B SaaS Pricing, Auto-Renewal & `llms.txt` Data Feed API**.

- **Live Hosted API (Free Sandbox: 10 calls/day/IP, zero signup)**: `https://saas-pricing-geo-feed-api.f76560453.workers.dev`
- **Free 50-Domain Benchmark JSON Endpoint**: `https://saas-pricing-geo-feed-api.f76560453.workers.dev/v1/feed/sample`
- **OpenAPI 3.1 Spec**: `https://saas-pricing-geo-feed-api.f76560453.workers.dev/openapi.json`
- **Apify Store Pay-Per-Event (PPE) Mode**: `$0.02` per audited SaaS domain (80% developer revenue share, zero infrastructure to manage)

## Key Findings from the Live 50-Domain Crawl (`2026-12-23`)
| Metric | Result (n = 50) | Share |
|---|---:|---:|
| Valid `/llms.txt` present | 42 / 50 | 84% |
| `/llms.txt` Soft-404 (HTML returned with HTTP 200) | 1 / 50 | 2% |
| Valid `/llms-full.txt` present | 13 / 50 | 26% |
| `GPTBot` allowed in `robots.txt` | 48 / 50 | 96% |
| `CCBot` explicitly blocked | 2 / 50 | 4% |
| Structured JSON-LD `@graph` detected | 11 / 50 | 22% |
| Transparent SSR public pricing visible on `/pricing` | 19 / 50 | 38% |
| Auto-renewal clause detected on `/terms` | 4 / 50 | 8% |
| Average AI-Readiness Score | **58.7 / 100** | C+ |

## Sample Preview (Full 50-Row Files in `data/`)
Download the complete dataset in [`data/top-50-b2b-saas-live-snapshot.json`](./data/top-50-b2b-saas-live-snapshot.json) or [`data/top-50-b2b-saas-live-snapshot.csv`](./data/top-50-b2b-saas-live-snapshot.csv).

| Rank | Domain | Category | Score | Grade | `/llms.txt` | `/llms-full.txt` | `GPTBot` | JSON-LD `@graph` | SSR Pricing | Public Price Range |
|---:|---|---|---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| 1 | `stripe.com` | Payments & Billing | 65 | B | Yes | No | allow | No | Yes | `$90 - $620` |
| 2 | `linear.app` | Issue Tracking | 65 | B | Yes | No | allow | No | Yes | `$10 - $16` |
| 3 | `vercel.com` | Frontend Cloud | 75 | B | Yes | No | allow | No | Yes | `$0 - $20` |
| 4 | `supabase.com` | Backend as a Service | 90 | A | Yes | Yes | allow | No | Yes | `$0 - $599` |
| 5 | `cloudflare.com` | Edge Infrastructure | 70 | B | Yes | Yes | allow | No | No | Hidden / JS |
| 6 | `notion.so` | Workspace & Docs | 85 | A | Yes | No | allow | Yes | Yes | `$0 - $20` |
| 7 | `figma.com` | Product Design | 0 | D | No | No | disallow | No | No | Hidden / JS |
| 13 | `resend.com` | Transactional Email | 100 | A | Yes | Yes | allow | Yes | Yes | `$20 - $150` |
| 17 | `upstash.com` | Serverless Redis | 100 | A | Yes | Yes | allow | Yes | Yes | `$10 - $200` |
| 22 | `zapier.com` | Workflow Automation | 100 | A | Yes | Yes | allow | Yes | Yes | `$0 - $69` |

## 1-Line Live Query (Audit Any B2B SaaS Domain Right Now)
```bash
curl -s -X POST https://saas-pricing-geo-feed-api.f76560453.workers.dev/v1/audit/domain \
  -H "Content-Type: application/json" \
  -d '{"domain":"stripe.com"}'
```
Or run the included zero-dependency script:
```bash
node scripts/query-live.mjs linear.app
```

## Weekly Full-Catalog Subscriptions & Diff Feeds (Cancel Anytime)
Need weekly automated monitoring across 200 to 1,000+ B2B SaaS competitors with deterministic JSON Diff alerts (`POST /v1/diff/snapshots`) for price hikes, `llms.txt` regressions, and auto-renewal notice window changes?

All plans authenticate directly with your **Creem Native License Key** (`Authorization: Bearer <KEY>`, monthly or annual recurring, cancel anytime):
- **Monitor Plan** (200 domains/week, 5,000 live API calls/mo): [**$99/mo**](https://www.creem.io/product/prod_6tPxTjCQTVN9xKr8bw54nO) | [**$990/yr**](https://www.creem.io/product/prod_3EB3oFkgjwS3S7EslV9p5y)
- **Intelligence Plan** (1,000 domains/week, 25,000 live API calls/mo + Weekly Diff Engine): [**$299/mo**](https://www.creem.io/product/prod_12aQhVsFVMnlGT1yOnT8Eq) | [**$2,990/yr**](https://www.creem.io/product/prod_26V5rAaQomTLkQPRu8xP83)
- **Agency Pro All-Access ($499/mo)**: automatically unlocks Intelligence (25,000 calls/mo) across all hosted APIs.
- **Pay-Per-Event (Apify Actor)**: `$0.02` per audited domain + `$0.005` per snapshot diff.

## License
MIT (see [LICENSE](./LICENSE)).

## Free Import-Ready n8n Workflow Blueprint (EXP-001)
- **Free 9-Node Daily B2B Competitor Pricing Monitor n8n JSON Blueprint (Public Gist)**: https://gist.github.com/xiaomo945/c142fb701cf01828996fc5e1ed103a1c
- **Full 10-Blueprint Enterprise n8n Compliance & Ops Pack (DK16, $49 One-Time ZIP)**: [Instant Creem Checkout](https://www.creem.io/product/prod_47cytc2hCWUxMnOO0W0FTF) | [Instant ZIP Claim Portal](https://tryouraitools.com/kit/?product=dk16)
