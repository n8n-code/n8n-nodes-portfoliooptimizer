import type { INodeProperties } from 'n8n-workflow';

export const assetsVolatilityDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Volatility"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Volatility",
					"value": "POST Assets Volatility",
					"action": "Volatility",
					"description": "Compute the volatility (i.e., standard deviation) of one or several asset(s) from either:  \n* The asset returns\n* The asset covariance matrix\n* The asset variance(s)\n\nReferences\n* [Wikipedia, Standard Deviation](https://en.wikipedia.org/wiki/Standard_deviation)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/volatility"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/volatility",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Volatility"
					],
					"operation": [
						"POST Assets Volatility"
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
						"Assets Volatility"
					],
					"operation": [
						"POST Assets Volatility"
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
						"Assets Volatility"
					],
					"operation": [
						"POST Assets Volatility"
					]
				}
			}
		},
];
