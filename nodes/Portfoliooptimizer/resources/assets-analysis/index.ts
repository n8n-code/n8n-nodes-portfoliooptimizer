import type { INodeProperties } from 'n8n-workflow';

export const assetsAnalysisDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Analysis"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Analysis Absorption Ratio",
					"value": "POST Assets Analysis Absorption Ratio",
					"action": "Absorption Ratio",
					"description": "Compute the absorption ratio associated to a universe of assets.\n\nReferences\n* [Mark Kritzman, Yuanzhen Li, Sebastien Page and Roberto Rigobon, Principal Components as a Measure of Systemic Risk, The Journal of Portfolio Management Summer 2011, 37 (4) 112-126](https://jpm.pm-research.com/content/37/4/112)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/analysis/absorption-ratio"
						}
					}
				},
				{
					"name": "POST Assets Analysis Turbulence Index",
					"value": "POST Assets Analysis Turbulence Index",
					"action": "Turbulence Index",
					"description": "Compute the turbulence index associated to a universe of assets.\n\nReferences\n* [M. Kritzman, Y. Li, Skulls, Financial Turbulence, and Risk Management,Financial Analysts Journal, Volume 66, Number 5, Pages 30-41, Year 2010](https://www.tandfonline.com/doi/abs/10.2469/faj.v66.n5.3)\n* [Kinlaw, W., Turkington, D. Correlation surprise. J Asset Manag 14, 385–399 (2013)](https://link.springer.com/article/10.1057/jam.2013.27)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/analysis/turbulence-index"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/analysis/absorption-ratio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Absorption Ratio"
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Absorption Ratio"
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Absorption Ratio"
					]
				}
			}
		},
		{
			"displayName": "Assets Covariance Matrix Eigenvectors",
			"name": "assetsCovarianceMatrixEigenvectors",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "assetsCovarianceMatrixEigenvectors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Absorption Ratio"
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Absorption Ratio"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/analysis/turbulence-index",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Turbulence Index"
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Turbulence Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Average Returns",
			"name": "assetsAverageReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsAverageReturns[i] is the average return of asset i over an historical reference period",
			"routing": {
				"send": {
					"property": "assetsAverageReturns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Turbulence Index"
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
			"description": "assetsCovarianceMatrix[i][j] is the covariance between the asset i and the asset j over an historical reference period",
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Turbulence Index"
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
			"description": "assetsReturns[i] is the return of asset i over a period different from the historical reference period",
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Turbulence Index"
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
						"Assets Analysis"
					],
					"operation": [
						"POST Assets Analysis Turbulence Index"
					]
				}
			}
		},
];
