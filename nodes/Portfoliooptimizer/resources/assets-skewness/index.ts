import type { INodeProperties } from 'n8n-workflow';

export const assetsSkewnessDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Skewness"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Skewness",
					"value": "POST Assets Skewness",
					"action": "Skewness",
					"description": "Compute the skewness of one or several asset(s), from the asset returns.\n\nReferences\n* [Wikipedia, Skewness](https://en.wikipedia.org/wiki/Skewness)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/skewness"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/skewness",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Skewness"
					],
					"operation": [
						"POST Assets Skewness"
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
						"Assets Skewness"
					],
					"operation": [
						"POST Assets Skewness"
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
						"Assets Skewness"
					],
					"operation": [
						"POST Assets Skewness"
					]
				}
			}
		},
];
