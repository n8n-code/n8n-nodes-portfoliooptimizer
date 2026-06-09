import type { INodeProperties } from 'n8n-workflow';

export const assetsKurtosisDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Kurtosis"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Kurtosis",
					"value": "POST Assets Kurtosis",
					"action": "Kurtosis",
					"description": "Compute the kurtosis of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Kurtosis](https://en.wikipedia.org/wiki/Kurtosis)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/kurtosis"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/kurtosis",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Kurtosis"
					],
					"operation": [
						"POST Assets Kurtosis"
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
						"Assets Kurtosis"
					],
					"operation": [
						"POST Assets Kurtosis"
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
						"Assets Kurtosis"
					],
					"operation": [
						"POST Assets Kurtosis"
					]
				}
			}
		},
];
