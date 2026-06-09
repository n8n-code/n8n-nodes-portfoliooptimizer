import type { INodeProperties } from 'n8n-workflow';

export const portfolioAnalysisSharpeRatioDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					]
				}
			},
			"options": [
				{
					"name": "POST Portfolio Analysis Sharpe Ratio",
					"value": "POST Portfolio Analysis Sharpe Ratio",
					"action": "Sharpe Ratio",
					"description": "Compute the Sharpe ratio of one or several portfolio(s) from either:\n* Portfolio assets arithmetic returns and assets covariance matrix\n* Portfolio values\n\nReferences\n* Carl R. Bacon, Practical Portfolio Performance Measurement and Attribution\n* Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/sharpe-ratio"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Sharpe Ratio Bias Adjusted",
					"value": "POST Portfolio Analysis Sharpe Ratio Bias Adjusted",
					"action": "Bias-Adjusted Sharpe Ratio",
					"description": "Compute the Sharpe ratio of one or several portfolio(s), adjusted for small sample bias.\n\nReferences\n* [Opdyke, J., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/sharpe-ratio/bias-adjusted"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Sharpe Ratio Confidence Interval",
					"value": "POST Portfolio Analysis Sharpe Ratio Confidence Interval",
					"action": "Sharpe Ratio Confidence Interval",
					"description": "Build a confidence interval for the Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/sharpe-ratio/confidence-interval"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Sharpe Ratio Probabilistic",
					"value": "POST Portfolio Analysis Sharpe Ratio Probabilistic",
					"action": "Probabilistic Sharpe Ratio",
					"description": "Compute the probabilistic Sharpe ratio of one or several portfolio(s).\n\nReferences\n* [Opdyke, J.D., Comparing Sharpe ratios: So where are the p-values?. J Asset Manag 8, 308–336 (2007)](https://link.springer.com/article/10.1057/palgrave.jam.2250084)\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/sharpe-ratio/probabilistic"
						}
					}
				},
				{
					"name": "POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length",
					"value": "POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length",
					"action": "Minimum Track Record Length",
					"description": "Compute the minimum track record length of one or several portfolio(s).\n\nReferences\n* [Bailey, David H. and Lopez de Prado, Marcos, The Sharpe Ratio Efficient Frontier (April 1, 2012). Journal of Risk, Vol. 15, No. 2, Winter 2012/13](https://ssrn.com/abstract=1821643)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /portfolio/analysis/sharpe-ratio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/sharpe-ratio/bias-adjusted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Bias Adjusted"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Bias Adjusted"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Bias Adjusted"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Bias Adjusted"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/sharpe-ratio/confidence-interval",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Confidence Interval"
					]
				}
			}
		},
		{
			"displayName": "Confidence Interval Type",
			"name": "confidenceIntervalType",
			"type": "options",
			"default": "twoSided",
			"description": "The type of confidence interval to build",
			"options": [
				{
					"name": "Two Sided",
					"value": "twoSided"
				},
				{
					"name": "Lower One Sided",
					"value": "lowerOneSided"
				},
				{
					"name": "Upper One Sided",
					"value": "upperOneSided"
				}
			],
			"routing": {
				"send": {
					"property": "confidenceIntervalType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Confidence Interval"
					]
				}
			}
		},
		{
			"displayName": "Confidence Level",
			"name": "confidenceLevel",
			"type": "number",
			"default": 0.95,
			"description": "The confidence level of the confidence interval to build, in percentage",
			"routing": {
				"send": {
					"property": "confidenceLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Confidence Interval"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Confidence Interval"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Confidence Interval"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Confidence Interval"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/sharpe-ratio/probabilistic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Benchmark Sharpe Ratio",
			"name": "benchmarkSharpeRatio",
			"type": "number",
			"default": 0,
			"description": "The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values",
			"routing": {
				"send": {
					"property": "benchmarkSharpeRatio",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/analysis/sharpe-ratio/probabilistic/minimum-track-record-length",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Benchmark Sharpe Ratio",
			"name": "benchmarkSharpeRatio",
			"type": "number",
			"default": 0,
			"description": "The Sharpe ratio of the benchmark, in the same sampling frequency as the sampling frequency of the portfolio values",
			"routing": {
				"send": {
					"property": "benchmarkSharpeRatio",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length"
					]
				}
			}
		},
		{
			"displayName": "Confidence Level",
			"name": "confidenceLevel",
			"type": "number",
			"default": 0.95,
			"description": "The confidence level of the minimum track record length, in percentage",
			"routing": {
				"send": {
					"property": "confidenceLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length"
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
						"Portfolio Analysis Sharpe Ratio"
					],
					"operation": [
						"POST Portfolio Analysis Sharpe Ratio Probabilistic Minimum Track Record Length"
					]
				}
			}
		},
];
