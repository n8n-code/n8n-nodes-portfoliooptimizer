# @n8n-dev/n8n-nodes-portfoliooptimizer

![portfoliooptimizer Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-portfoliooptimizer.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-portfoliooptimizer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing portfoliooptimizer API integrations by hand.**

Every time you connect n8n to portfoliooptimizer, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to portfoliooptimizer took 5 minutes, not half a day?**

This node gives you **17+ resources** out of the box: **Assets Analysis**, **Assets Correlation Matrix**, **Assets Covariance Matrix**, **Assets Kurtosis**, **Assets Prices**, and 12 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-portfoliooptimizer
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-portfoliooptimizer`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **portfoliooptimizer API** → paste your API key
3. Drag the **portfoliooptimizer** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Assets Analysis | Post absorption ratio, Post turbulence index |
| Assets Correlation Matrix | Post correlation matrix, Post correlation matrix bounds, Post denoised correlation matrix, Post correlation matrix distance, Post correlation matrix effective rank, Post correlation matrix informativeness, Post nearest correlation matrix, Post random correlation matrix, Post correlation matrix shrinkage, Post theoryimplied correlation matrix, Post correlation matrix validation |
| Assets Covariance Matrix | Post covariance matrix, Post covariance matrix effective rank, Post exponentially weighted covariance matrix, Post covariance matrix validation |
| Assets Kurtosis | Post kurtosis |
| Assets Prices | Post adjusted prices, Post forwardadjusted prices |
| Assets Returns | Post arithmetic returns, Post arithmetic average return |
| Assets Returns Simulation | Post bootstrap |
| Assets Skewness | Post skewness |
| Assets Variance | Post variance |
| Assets Volatility | Post volatility |
| Factors | Post residualization |
| Portfolio Analysis | Post alpha, Post beta, Post conditional value at risk, Post return contributions, Post risk contributions, Post correlation spectrum, Post diversification ratio, Post drawdowns, Post effective number of bets, Post factor exposures, Post meanvariance efficient frontier, Post meanvariance minimum variance frontier, Post arithmetic return, Post arithmetic average return, Post tracking error, Post ulcer index, Post ulcer performance index, Post value at risk, Post volatility |
| Portfolio Analysis Sharpe Ratio | Post sharpe ratio, Post biasadjusted sharpe ratio, Post sharpe ratio confidence interval, Post probabilistic sharpe ratio, Post minimum track record length |
| Portfolio Construction | Post investable portfolio, Post mimicking portfolio, Post random portfolio |
| Portfolio Optimization | Post equal risk contributions portfolio, Post equal sharpe ratio contributions portfolio, Post equal volatility weighted portfolio, Post equal weighted portfolio, Post hierarchical risk parity portfolio, Post hierarchical clusteringbased risk parity portfolio, Post inverse variance weighted portfolio, Post inverse volatility weighted portfolio, Post market capitalization weighted portfolio, Post maximum decorrelation portfolio, Post maximum ulcer performance index portfolio, Post minimum correlation portfolio, Post minimum ulcer index portfolio, Post most diversified portfolio |
| Portfolio Optimization Mean Variance | Post maximum return portfolio, Post diversified maximum return portfolio, Post subset resamplingbased maximum return portfolio, Post maximum sharpe ratio portfolio, Post diversified maximum sharpe ratio portfolio, Post subset resamplingbased maximum sharpe ratio portfolio, Post meanvariance efficient portfolio, Post diversified meanvariance efficient portfolio, Post subset resamplingbased meanvariance efficient portfolio, Post minimum variance portfolio, Post diversified minimum variance portfolio, Post subset resamplingbased minimum variance portfolio |
| Portfolio Simulation | Post driftweight portfolio rebalancing, Post fixedweight portfolio rebalancing, Post randomweight portfolio rebalancing |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from portfoliooptimizer docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official portfoliooptimizer OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **portfoliooptimizer** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the portfoliooptimizer API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
