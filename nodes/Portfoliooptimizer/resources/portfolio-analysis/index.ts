import type { INodeProperties } from 'n8n-workflow';

export const portfolioAnalysisDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					]
				}
			},
			"options": [
				{
					"name": "POST Portfolio Analysis Alpha",
					"value": "POST Portfolio Analysis Alpha",
					"action": "Alpha",
					"description": "Compute the Jensen’s alpha of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/alpha"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Beta",
					"value": "POST Portfolio Analysis Beta",
					"action": "Beta",
					"description": "Compute the beta of one or several portfolio(s) in the Capital Asset Pricing Model (CAPM).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution  \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/beta"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Conditional Value At Risk",
					"value": "POST Portfolio Analysis Conditional Value At Risk",
					"action": "Conditional Value At Risk",
					"description": "Compute the conditional value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/conditional-value-at-risk"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Contributions Return",
					"value": "POST Portfolio Analysis Contributions Return",
					"action": "Return Contributions",
					"description": "Perform a return contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/contributions/return"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Contributions Risk",
					"value": "POST Portfolio Analysis Contributions Risk",
					"action": "Risk Contributions",
					"description": "Perform a risk contribution analysis of one or several portfolio(s), optionally using groups of assets.\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/contributions/risk"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Correlation Spectrum",
					"value": "POST Portfolio Analysis Correlation Spectrum",
					"action": "Correlation Spectrum",
					"description": "Compute the correlation spectrum of one or several portfolio(s).\n\nReferences\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/correlation-spectrum"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Diversification Ratio",
					"value": "POST Portfolio Analysis Diversification Ratio",
					"action": "Diversification Ratio",
					"description": "Compute the diversification ratio of one or several portfolio(s).\n\nReferences\n* [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n* [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/diversification-ratio"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Drawdowns",
					"value": "POST Portfolio Analysis Drawdowns",
					"action": "Drawdowns",
					"description": "Compute the drawdown function - also called the underwater equity curve -, as well as the worst 10 drawdowns of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Drawdown](https://en.wikipedia.org/wiki/Drawdown_(economics))        \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/drawdowns"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Effective Number Of Bets",
					"value": "POST Portfolio Analysis Effective Number Of Bets",
					"action": "Effective Number of Bets",
					"description": "Compute the effective number of bets of one or several portfolio(s).\n\nReferences\n* [Meucci, Attilio and Santangelo, Alberto and Deguest, Romain, Risk Budgeting and Diversification Based on Optimized Uncorrelated Factors (November 10, 2015)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2276632)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/effective-number-of-bets"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Factors Exposures",
					"value": "POST Portfolio Analysis Factors Exposures",
					"action": "Factor Exposures",
					"description": "Compute the exposures of one or several portfolio(s) to a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Measuring Factor Exposures: Uses and Abuses, Ronen Israel and Adrienne Ross, The Journal of Alternative Investments Summer 2017, 20 (1) 10-25](https://jai.pm-research.com/content/20/1/10.short) \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/factors/exposures"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Mean Variance Efficient Frontier",
					"value": "POST Portfolio Analysis Mean Variance Efficient Frontier",
					"action": "Mean-Variance Efficient Frontier",
					"description": "Compute the discretized mean-variance efficient frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/mean-variance/efficient-frontier"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Mean Variance Minimum Variance Frontier",
					"value": "POST Portfolio Analysis Mean Variance Minimum Variance Frontier",
					"action": "Mean-Variance Minimum Variance Frontier",
					"description": "Compute the discretized mean-variance minimum variance frontier associated to a list of assets, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraint\n\n> This endpoint is similar to the endpoint [`/portfolio/analysis/mean-variance/efficient-frontier`](#post-/portfolio/analysis/mean-variance/efficient-frontier), because the mean-variance efficient frontier is the \"top\" portion of the mean-variance minimum variance frontier.\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/mean-variance/minimum-variance-frontier"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Return",
					"value": "POST Portfolio Analysis Return",
					"action": "Arithmetic Return",
					"description": "Compute the arithmetic return of one or several portfolio(s) from either:  \n* Portfolio assets arithmetic returns\n* Portfolio values\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/return"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Returns Average",
					"value": "POST Portfolio Analysis Returns Average",
					"action": "Arithmetic Average Return",
					"description": "Compute the arithmetic average of the arithmetic return(s) of one or several portfolio(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/returns/average"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Tracking Error",
					"value": "POST Portfolio Analysis Tracking Error",
					"action": "Tracking Error",
					"description": "Compute the tracking error between a benchmark and one or several portfolio(s).\n\nReferences\n* [Wikipedia, Tracking error](https://en.wikipedia.org/wiki/Tracking_error) \n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/tracking-error"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Ulcer Index",
					"value": "POST Portfolio Analysis Ulcer Index",
					"action": "Ulcer Index",
					"description": "Compute the Ulcer Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/ulcer-index"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Ulcer Performance Index",
					"value": "POST Portfolio Analysis Ulcer Performance Index",
					"action": "Ulcer Performance Index",
					"description": "Compute the Ulcer Performance Index of one or several portfolio(s).\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/ulcer-performance-index"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Value At Risk",
					"value": "POST Portfolio Analysis Value At Risk",
					"action": "Value At Risk",
					"description": "Compute the value at risk of one or several portfolio(s) from portfolio values.\n\nReferences\n* [Wikipedia, Value at risk](https://en.wikipedia.org/wiki/Value_at_risk)\n* [Acerbi, C. and Tasche, D. (2002), Expected Shortfall: A Natural Coherent Alternative to Value at Risk. Economic Notes, 31: 379-388](https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0300.00091)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/value-at-risk"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Volatility",
					"value": "POST Portfolio Analysis Volatility",
					"action": "Volatility",
					"description": "Compute the volatility (i.e., standard deviation) of one or several portfolio(s) from either:  \n* Portfolio assets covariance matrix\n* Portfolio values\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation#Finance)\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/volatility"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /portfolio/analysis/alpha",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Alpha"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Benchmark Returns",
			"name": "benchmarkReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays",
			"routing": {
				"send": {
					"property": "benchmarkReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Alpha"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioReturns\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Alpha"
					]
				}
			}
		},
		{
			"displayName": "Risk Free Rate",
			"name": "riskFreeRate",
			"type": "number",
			"default": 0,
			"description": "The risk free rate, assumed to be constant for any time t",
			"routing": {
				"send": {
					"property": "riskFreeRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Alpha"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Alpha"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/beta",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Beta"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Benchmark Returns",
			"name": "benchmarkReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays",
			"routing": {
				"send": {
					"property": "benchmarkReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Beta"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioReturns\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Beta"
					]
				}
			}
		},
		{
			"displayName": "Risk Free Rate",
			"name": "riskFreeRate",
			"type": "number",
			"default": 0,
			"description": "The risk free rate, assumed to be constant for any time t",
			"routing": {
				"send": {
					"property": "riskFreeRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Beta"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Beta"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/conditional-value-at-risk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Conditional Value At Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alpha",
			"name": "alpha",
			"type": "number",
			"default": 0,
			"description": "The conditional value at risk level",
			"routing": {
				"send": {
					"property": "alpha",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Conditional Value At Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioValues\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Conditional Value At Risk"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Conditional Value At Risk"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/contributions/return",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Return"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Return"
					]
				}
			}
		},
		{
			"displayName": "Assets Groups",
			"name": "assetsGroups",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"routing": {
				"send": {
					"property": "assetsGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Return"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Returns",
			"name": "assetsReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsReturns[i] is the arithmetic return of asset i",
			"routing": {
				"send": {
					"property": "assetsReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Return"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Return"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Return"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/contributions/risk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Risk"
					]
				}
			}
		},
		{
			"displayName": "Assets Groups",
			"name": "assetsGroups",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"routing": {
				"send": {
					"property": "assetsGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Risk"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Contributions Risk"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/correlation-spectrum",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Correlation Spectrum"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Correlation Spectrum"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Correlation Spectrum"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Correlation Spectrum"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Correlation Spectrum"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/diversification-ratio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Diversification Ratio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Diversification Ratio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Diversification Ratio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Diversification Ratio"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Diversification Ratio"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/drawdowns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Drawdowns"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioValues\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Drawdowns"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Drawdowns"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/effective-number-of-bets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Effective Number Of Bets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Effective Number Of Bets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Effective Number Of Bets"
					]
				}
			}
		},
		{
			"displayName": "Factors Extraction Method",
			"name": "factorsExtractionMethod",
			"type": "options",
			"default": "exactMinimumLinearTorsion",
			"description": "The method used to extract the uncorrelated risk factors from the asset covariance matrix",
			"options": [
				{
					"name": "Principal Component Analysis",
					"value": "principalComponentAnalysis"
				},
				{
					"name": "Exact Minimum Linear Torsion",
					"value": "exactMinimumLinearTorsion"
				},
				{
					"name": "Approximate Minimum Linear Torsion",
					"value": "approximateMinimumLinearTorsion"
				}
			],
			"routing": {
				"send": {
					"property": "factorsExtractionMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Effective Number Of Bets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Effective Number Of Bets"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Effective Number Of Bets"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/factors/exposures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Factors Exposures"
					]
				}
			}
		},
		{
			"displayName": "Factors",
			"name": "factors",
			"type": "json",
			"default": "[\n  {\n    \"factorReturns\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "factors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Factors Exposures"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioReturns\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Factors Exposures"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Factors Exposures"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/mean-variance/efficient-frontier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Returns",
			"name": "assetsReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsReturns[i] is the arithmetic return of asset i",
			"routing": {
				"send": {
					"property": "assetsReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "number",
			"default": 25,
			"description": "The number of portfolios to compute on the mean-variance efficient frontier",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Efficient Frontier"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/mean-variance/minimum-variance-frontier",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Returns",
			"name": "assetsReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsReturns[i] is the arithmetic return of asset i",
			"routing": {
				"send": {
					"property": "assetsReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "number",
			"default": 25,
			"description": "The number of portfolios to compute on the mean-variance minimum variance frontier",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Mean Variance Minimum Variance Frontier"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/return",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Return"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Return"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Returns",
			"name": "assetsReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsReturns[i] is the arithmetic return of asset i",
			"routing": {
				"send": {
					"property": "assetsReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Return"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Return"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Return"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/returns/average",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Returns Average"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioValues\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Returns Average"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Returns Average"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/tracking-error",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Tracking Error"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Benchmark Returns",
			"name": "benchmarkReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the portfolioReturns arrays",
			"routing": {
				"send": {
					"property": "benchmarkReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Tracking Error"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioReturns\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Tracking Error"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Tracking Error"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/ulcer-index",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioValues\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Risk Free Rate",
			"name": "riskFreeRate",
			"type": "number",
			"default": 0,
			"description": "The risk free rate",
			"routing": {
				"send": {
					"property": "riskFreeRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Index"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Index"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/ulcer-performance-index",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Performance Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioValues\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Performance Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Risk Free Rate",
			"name": "riskFreeRate",
			"type": "number",
			"default": 0,
			"description": "The risk free rate",
			"routing": {
				"send": {
					"property": "riskFreeRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Performance Index"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Ulcer Performance Index"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/value-at-risk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Value At Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alpha",
			"name": "alpha",
			"type": "number",
			"default": 0,
			"description": "The value at risk level",
			"routing": {
				"send": {
					"property": "alpha",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Value At Risk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"portfolioValues\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Value At Risk"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Value At Risk"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/volatility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Volatility"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "number",
			"default": 0,
			"description": "The number of assets",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Volatility"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Covariance Matrix",
			"name": "assetsCovarianceMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Volatility"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "json",
			"default": "[\n  {\n    \"assetsWeights\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "portfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Volatility"
					]
				}
			}
		},
		{
			"displayName": "X API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "An [API key](#overview--api-key) is required to benefit from [higher API limits](#overview--api-limits).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis"
					],
					"operation": [
						"POST Portfolio Analysis Volatility"
					]
				}
			}
		},
];
