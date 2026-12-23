// Zero-dependency 1-line live query CLI for the B2B SaaS Pricing, Auto-Renewal & llms.txt Data Feed API.
// Usage: node scripts/query-live.mjs stripe.com

const domain = process.argv[2] || 'stripe.com';
const API_URL = 'https://saas-pricing-geo-feed-api.f76560453.workers.dev/v1/audit/domain';

const headers = {
  'Content-Type': 'application/json',
  ...(process.env.CREEM_LICENSE_KEY ? { Authorization: `Bearer ${process.env.CREEM_LICENSE_KEY}` } : {}),
};

const res = await fetch(API_URL, {
  method: 'POST',
  headers,
  body: JSON.stringify({ domain }),
});

const data = await res.json();
console.log(JSON.stringify({ httpStatus: res.status, planTier: res.headers.get('x-plan-tier'), ...data }, null, 2));
