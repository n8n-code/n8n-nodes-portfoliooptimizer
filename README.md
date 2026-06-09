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

<details>
<summary><b>Assets Analysis</b> (2 operations)</summary>

- Post Absorption Ratio
- Post Turbulence Index

</details>

<details>
<summary><b>Assets Correlation Matrix</b> (11 operations)</summary>

- Post Correlation Matrix
- Post Correlation Matrix Bounds
- Post Denoised Correlation Matrix
- Post Correlation Matrix Distance
- Post Correlation Matrix Effective Rank
- Post Correlation Matrix Informativeness
- Post Nearest Correlation Matrix
- Post Random Correlation Matrix
- Post Correlation Matrix Shrinkage
- Post Theory Implied Correlation Matrix
- Post Correlation Matrix Validation

</details>

<details>
<summary><b>Assets Covariance Matrix</b> (4 operations)</summary>

- Post Covariance Matrix
- Post Covariance Matrix Effective Rank
- Post Exponentially Weighted Covariance Matrix
- Post Covariance Matrix Validation

</details>

<details>
<summary><b>Assets Kurtosis</b> (1 operations)</summary>

- Post Kurtosis

</details>

<details>
<summary><b>Assets Prices</b> (2 operations)</summary>

- Post Adjusted Prices
- Post Forward Adjusted Prices

</details>

<details>
<summary><b>Assets Returns</b> (2 operations)</summary>

- Post Arithmetic Returns
- Post Arithmetic Average Return

</details>

<details>
<summary><b>Assets Returns Simulation</b> (1 operations)</summary>

- Post Bootstrap

</details>

<details>
<summary><b>Assets Skewness</b> (1 operations)</summary>

- Post Skewness

</details>

<details>
<summary><b>Assets Variance</b> (1 operations)</summary>

- Post Variance

</details>

<details>
<summary><b>Assets Volatility</b> (1 operations)</summary>

- Post Volatility

</details>

<details>
<summary><b>Factors</b> (1 operations)</summary>

- Post Residualization

</details>

<details>
<summary><b>Portfolio Analysis</b> (19 operations)</summary>

- Post Alpha
- Post Beta
- Post Conditional Value At Risk
- Post Return Contributions
- Post Risk Contributions
- Post Correlation Spectrum
- Post Diversification Ratio
- Post Drawdowns
- Post Effective Number of Bets
- Post Factor Exposures
- Post Mean Variance Efficient Frontier
- Post Mean Variance Minimum Variance Frontier
- Post Arithmetic Return
- Post Arithmetic Average Return
- Post Tracking Error
- Post Ulcer Index
- Post Ulcer Performance Index
- Post Value At Risk
- Post Volatility

</details>

<details>
<summary><b>Portfolio Analysis Sharpe Ratio</b> (5 operations)</summary>

- Post Sharpe Ratio
- Post Bias Adjusted Sharpe Ratio
- Post Sharpe Ratio Confidence Interval
- Post Probabilistic Sharpe Ratio
- Post Minimum Track Record Length

</details>

<details>
<summary><b>Portfolio Construction</b> (3 operations)</summary>

- Post Investable Portfolio
- Post Mimicking Portfolio
- Post Random Portfolio

</details>

<details>
<summary><b>Portfolio Optimization</b> (14 operations)</summary>

- Post Equal Risk Contributions Portfolio
- Post Equal Sharpe Ratio Contributions Portfolio
- Post Equal Volatility Weighted Portfolio
- Post Equal Weighted Portfolio
- Post Hierarchical Risk Parity Portfolio
- Post Hierarchical Clustering Based Risk Parity Portfolio
- Post Inverse Variance Weighted Portfolio
- Post Inverse Volatility Weighted Portfolio
- Post Market Capitalization Weighted Portfolio
- Post Maximum Decorrelation Portfolio
- Post Maximum Ulcer Performance Index Portfolio
- Post Minimum Correlation Portfolio
- Post Minimum Ulcer Index Portfolio
- Post Most Diversified Portfolio

</details>

<details>
<summary><b>Portfolio Optimization Mean Variance</b> (12 operations)</summary>

- Post Maximum Return Portfolio
- Post Diversified Maximum Return Portfolio
- Post Subset Resampling Based Maximum Return Portfolio
- Post Maximum Sharpe Ratio Portfolio
- Post Diversified Maximum Sharpe Ratio Portfolio
- Post Subset Resampling Based Maximum Sharpe Ratio Portfolio
- Post Mean Variance Efficient Portfolio
- Post Diversified Mean Variance Efficient Portfolio
- Post Subset Resampling Based Mean Variance Efficient Portfolio
- Post Minimum Variance Portfolio
- Post Diversified Minimum Variance Portfolio
- Post Subset Resampling Based Minimum Variance Portfolio

</details>

<details>
<summary><b>Portfolio Simulation</b> (3 operations)</summary>

- Post Drift weight Portfolio Rebalancing
- Post Fixed weight Portfolio Rebalancing
- Post Random weight Portfolio Rebalancing

</details>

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
