import type { INodeProperties } from 'n8n-workflow';

export const assetsReturnsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Returns",
					"value": "POST Assets Returns",
					"action": "Arithmetic Returns",
					"description": "Compute the arithmetic return(s) of one or several asset(s) for one or several time period(s).\n\nReferences\n* [Wikipedia, Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Return)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/returns"
						}
					}
				},
				{
					"name": "POST Assets Returns Average",
					"value": "POST Assets Returns Average",
					"action": "Arithmetic Average Return",
					"description": "Compute the arithmetic average of the return(s) of one or several asset(s).\n\nReferences\n* [Wikipedia, Arithmetic Average Rate of Return](https://en.wikipedia.org/wiki/Rate_of_return#Arithmetic_average_rate_of_return)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/returns/average"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/returns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns"
					],
					"operation": [
						"POST Assets Returns"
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
						"Assets Returns"
					],
					"operation": [
						"POST Assets Returns"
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
						"Assets Returns"
					],
					"operation": [
						"POST Assets Returns"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/returns/average",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns"
					],
					"operation": [
						"POST Assets Returns Average"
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
						"Assets Returns"
					],
					"operation": [
						"POST Assets Returns Average"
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
						"Assets Returns"
					],
					"operation": [
						"POST Assets Returns Average"
					]
				}
			}
		},
];
