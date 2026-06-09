import type { INodeProperties } from 'n8n-workflow';

export const assetsPricesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Prices"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Prices Adjusted",
					"value": "POST Assets Prices Adjusted",
					"action": "Adjusted Prices",
					"description": "Compute the backward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the last date for which unadjusted prices are available, which implies that:\n* The price on the last date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the last date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/prices/adjusted"
						}
					}
				},
				{
					"name": "POST Assets Prices Adjusted Forward",
					"value": "POST Assets Prices Adjusted Forward",
					"action": "Forward-Adjusted Prices",
					"description": "Compute the forward-adjusted prices of one or several asset(s) for one or several date(s) from:\n* Unadjusted prices\n* Capital distributions, like stock dividends\n* Splits, like stock splits\n\nThe adjustment base date is chosen to be the first date for which unadjusted prices are available, which implies that:\n* The price on the first date for which unadjusted prices are available is left unadjusted\n* The price on any other date is adjusted based on the capital distributions and the splits which occurred between this date and the first date for which unadjusted prices are available\n\nReferences\n* [Center for Research in Security Prices](https://www.crsp.org/products/documentation/crsp-calculations)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/prices/adjusted/forward"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/prices/adjusted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Prices"
					],
					"operation": [
						"POST Assets Prices Adjusted"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetDividends\": [\n      {}\n    ],\n    \"assetPrices\": [\n      {}\n    ],\n    \"assetSplits\": [\n      {}\n    ]\n  }\n]",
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
						"Assets Prices"
					],
					"operation": [
						"POST Assets Prices Adjusted"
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
						"Assets Prices"
					],
					"operation": [
						"POST Assets Prices Adjusted"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/prices/adjusted/forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Prices"
					],
					"operation": [
						"POST Assets Prices Adjusted Forward"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetDividends\": [\n      {}\n    ],\n    \"assetPrices\": [\n      {}\n    ],\n    \"assetSplits\": [\n      {}\n    ]\n  }\n]",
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
						"Assets Prices"
					],
					"operation": [
						"POST Assets Prices Adjusted Forward"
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
						"Assets Prices"
					],
					"operation": [
						"POST Assets Prices Adjusted Forward"
					]
				}
			}
		},
];
