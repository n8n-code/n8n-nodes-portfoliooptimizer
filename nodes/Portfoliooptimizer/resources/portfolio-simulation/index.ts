import type { INodeProperties } from 'n8n-workflow';

export const portfolioSimulationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Simulation"
					]
				}
			},
			"options": [
				{
					"name": "POST Portfolio Simulation Rebalancing Drift Weight",
					"value": "POST Portfolio Simulation Rebalancing Drift Weight",
					"action": "Drift-weight Portfolio Rebalancing",
					"description": "Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being never rebalanced (a.k.a. buy and hold).\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/simulation/rebalancing/drift-weight"
						}
					}
				},
				{
					"name": "POST Portfolio Simulation Rebalancing Fixed Weight",
					"value": "POST Portfolio Simulation Rebalancing Fixed Weight",
					"action": "Fixed-weight Portfolio Rebalancing",
					"description": "Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward fixed weights at the beginning of each time period.\n\nReferences\n* [Hillion, Pierre, The Ex-Ante Rebalancing Premium (March 11, 2016). INSEAD Working Paper No. 2016/15/FIN](https://ssrn.com/abstract=2746471)        \n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/simulation/rebalancing/fixed-weight"
						}
					}
				},
				{
					"name": "POST Portfolio Simulation Rebalancing Random Weight",
					"value": "POST Portfolio Simulation Rebalancing Random Weight",
					"action": "Random-weight Portfolio Rebalancing",
					"description": "Simulate the evolution of one or several portfolio(s) over one or several time period(s), the portfolio(s) being rebalanced toward random weights at the beginning of each time period.\n\nReferences\n* [R Stein, Not fooled by randomness: Using random portfolios to analyse investment funds, Investment Analysts Journal, 43:79, 1-15, DOI: 10.1080/10293523.2014.11082564](https://www.tandfonline.com/doi/abs/10.1080/10293523.2014.11082564)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/simulation/rebalancing/random-weight"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /portfolio/simulation/rebalancing/drift-weight",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Drift Weight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetPrices\": [\n      null\n    ]\n  }\n]",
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Drift Weight"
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Drift Weight"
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Drift Weight"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/simulation/rebalancing/fixed-weight",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Fixed Weight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetPrices\": [\n      null\n    ]\n  }\n]",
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Fixed Weight"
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Fixed Weight"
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Fixed Weight"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/simulation/rebalancing/random-weight",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Random Weight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetPrices\": [\n      null\n    ]\n  }\n]",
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Random Weight"
					]
				}
			}
		},
		{
			"displayName": "Portfolios",
			"name": "portfolios",
			"type": "number",
			"default": 25,
			"description": "The number of portfolios to simulate",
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Random Weight"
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
						"Portfolio Simulation"
					],
					"operation": [
						"POST Portfolio Simulation Rebalancing Random Weight"
					]
				}
			}
		},
];
