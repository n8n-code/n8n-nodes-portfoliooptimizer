import type { INodeProperties } from 'n8n-workflow';

export const factorsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Factors"
					]
				}
			},
			"options": [
				{
					"name": "POST Factors Residualization",
					"value": "POST Factors Residualization",
					"action": "Residualization",
					"description": "Compute the residuals of a factor against a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Factor Research, Factor Exposure Analysis: Exploring Residualization](https://insights.factorresearch.com/research-factor-exposure-analysis-exploring-residualization/)\n* [Catalina B. Garcia, Román Salmeron, Claudia Garcia & Jose Garcia (2019): Residualization: justification, properties and application, Journal of Applied Statistics](https://doi.org/10.1080/02664763.2019.1701638)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/factors/residualization"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /factors/residualization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Factors"
					],
					"operation": [
						"POST Factors Residualization"
					]
				}
			}
		},
		{
			"required": true,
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
						"Factors"
					],
					"operation": [
						"POST Factors Residualization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Residualized Factor",
			"name": "residualizedFactor",
			"type": "number",
			"default": 0,
			"description": "The index of the factor to residualize",
			"routing": {
				"send": {
					"property": "residualizedFactor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Factors"
					],
					"operation": [
						"POST Factors Residualization"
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
						"Factors"
					],
					"operation": [
						"POST Factors Residualization"
					]
				}
			}
		},
];
