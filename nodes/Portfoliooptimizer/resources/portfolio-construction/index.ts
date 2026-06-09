import type { INodeProperties } from 'n8n-workflow';

export const portfolioConstructionDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					]
				}
			},
			"options": [
				{
					"name": "POST Portfolio Construction Investable",
					"value": "POST Portfolio Construction Investable",
					"action": "Investable Portfolio",
					"description": "Compute an investable portfolio as close as possible, in terms of assets weights, to a desired portfolio, taking into account:\n* The desired assets weights\n* The desired assets groups weights\n* The desired maximum assets groups weights\n* The prices of the assets\n* The portfolio value\n* The requirement to purchase some assets by round lots or by odd lots\n* The possibility to purchase some assets by a fractional quantity of shares\n* The requirement to purchase a minimum number of shares, or a minimum monetary value, for some assets\n\nReferences\n* [Steiner, Andreas, Accuracy and Rounding in Portfolio Construction](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2261131)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/construction/investable"
						}
					}
				},
				{
					"name": "POST Portfolio Construction Mimicking",
					"value": "POST Portfolio Construction Mimicking",
					"action": "Mimicking Portfolio",
					"description": "Construct a portfolio as close as possible, in terms of returns, to a benchmark, optionally subject to:\n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences \n* Konstantinos Benidis, Yiyong Feng, Daniel P. Palomar, Optimization Methods for Financial Index Tracking: From Theory to Practice, now publishers Inc (7 juin 2018)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/construction/mimicking"
						}
					}
				},
				{
					"name": "POST Portfolio Construction Random",
					"value": "POST Portfolio Construction Random",
					"action": "Random Portfolio",
					"description": "Construct one or several random portfolio(s), optionally subject to:       \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> Because of the nature of the endpoint, subsequent calls with the same input data will result in different output data.\n\nReferences\n* [William Thornton Shaw, Monte Carlo Portfolio Optimization for General Investor Risk-Return Objectives and Arbitrary Return Distributions: A Solution for Long-Only Portfolios](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1680224)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/construction/random"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /portfolio/construction/investable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "Assets Groups Weights",
			"name": "assetsGroupsWeights",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsGroupsWeights[i] is the desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present",
			"routing": {
				"send": {
					"property": "assetsGroupsWeights",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "Assets Minimum Notional Values",
			"name": "assetsMinimumNotionalValues",
			"type": "json",
			"default": "[\n  0\n]",
			"description": "assetsMinimumNotionalValues[i] is the minimum monetary value that the position in the asset i is required to represent when the asset i is included in the portfolio",
			"routing": {
				"send": {
					"property": "assetsMinimumNotionalValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "Assets Minimum Positions",
			"name": "assetsMinimumPositions",
			"type": "json",
			"default": "[\n  1\n]",
			"description": "assetsMinimumPositions[i] is the minimum number of shares of the asset i that is required to purchase when the asset i is included in the portfolio (usual values are the same as for assetsSizeLots)",
			"routing": {
				"send": {
					"property": "assetsMinimumPositions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Prices",
			"name": "assetsPrices",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsPrices[i] is the price of the asset i",
			"routing": {
				"send": {
					"property": "assetsPrices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "Assets Size Lots",
			"name": "assetsSizeLots",
			"type": "json",
			"default": "[\n  1\n]",
			"description": "assetsSizeLots[i] is the number of shares by which it is required to purchase the asset i (usual values are 1 if the asset needs to be purchased share by share, 100 if the asset needs to be purchased by an integer multiple of 100 shares, and 1/1000000 - e.g. for Robinhood broker - if the asset can be purchased by fractional shares)",
			"routing": {
				"send": {
					"property": "assetsSizeLots",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "Assets Weights",
			"name": "assetsWeights",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsWeights[i] is the desired weight of the asset i in the portfolio, in percentage (can be null to indicate no specific desire)",
			"routing": {
				"send": {
					"property": "assetsWeights",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "Maximum Assets Groups Weights",
			"name": "maximumAssetsGroupsWeights",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "maximumAssetsGroupsWeights[k] is the maximum desired weight of the assets group k in the portfolio, in percentage (can be null to indicate no specific desire); requires assetsGroups to be present",
			"routing": {
				"send": {
					"property": "maximumAssetsGroupsWeights",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio Value",
			"name": "portfolioValue",
			"type": "number",
			"default": 0,
			"description": "The monetary value of the portfolio",
			"routing": {
				"send": {
					"property": "portfolioValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Investable"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/construction/mimicking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Mimicking"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetReturns\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "assets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Mimicking"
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
			"description": "benchmarkReturns[t] is the return of the benchmark at the time t; the benchmarkReturns array must have the same length as all the assetReturns arrays",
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Mimicking"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Mimicking"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Mimicking"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/construction/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Random"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Random"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Random"
					]
				}
			}
		},
		{
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "number",
			"default": 25,
			"description": "The number of portfolios to construct",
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Random"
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
						"Portfolio Construction"
					],
					"operation": [
						"POST Portfolio Construction Random"
					]
				}
			}
		},
];
