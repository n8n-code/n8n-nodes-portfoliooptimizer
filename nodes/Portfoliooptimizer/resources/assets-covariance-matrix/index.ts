import type { INodeProperties } from 'n8n-workflow';

export const assetsCovarianceMatrixDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Covariance Matrix"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Covariance Matrix",
					"value": "POST Assets Covariance Matrix",
					"action": "Covariance Matrix",
					"description": "Compute the covariance matrix of assets from either:  \n* The asset correlation matrix and their volatilities (i.e., standard deviations)\n* The asset correlation matrix and their variances\n* The asset returns\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/covariance/matrix"
						}
					}
				},
				{
					"name": "POST Assets Covariance Matrix Effective Rank",
					"value": "POST Assets Covariance Matrix Effective Rank",
					"action": "Covariance Matrix Effective Rank",
					"description": "Compute the effective rank of an asset covariance matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/covariance/matrix/effective-rank"
						}
					}
				},
				{
					"name": "POST Assets Covariance Matrix Exponentially Weighted",
					"value": "POST Assets Covariance Matrix Exponentially Weighted",
					"action": "Exponentially Weighted Covariance Matrix",
					"description": "Compute an exponentially weighted covariance matrix of assets returns.\n\nReferences\n* [RiskMetrics Group. Longerstaey, J. (1996). RiskMetrics technical document, Technical Report fourth edition](https://www.msci.com/documents/10199/5915b101-4206-4ba0-aee2-3449d5c7e95a)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/covariance/matrix/exponentially-weighted"
						}
					}
				},
				{
					"name": "POST Assets Covariance Matrix Validation",
					"value": "POST Assets Covariance Matrix Validation",
					"action": "Covariance Matrix Validation",
					"description": "Validate whether a matrix is a covariance matrix.\n\nReferences\n* [Wikipedia, Covariance Matrix](https://en.wikipedia.org/wiki/Covariance_matrix)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/covariance/matrix/validation"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/covariance/matrix",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/covariance/matrix/effective-rank",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Effective Rank"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Effective Rank"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Effective Rank"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Effective Rank"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/covariance/matrix/exponentially-weighted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Exponentially Weighted"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Exponentially Weighted"
					]
				}
			}
		},
		{
			"displayName": "Decay Factor",
			"name": "decayFactor",
			"type": "number",
			"default": 0.94,
			"description": "The exponential decay factor",
			"routing": {
				"send": {
					"property": "decayFactor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Exponentially Weighted"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Exponentially Weighted"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/covariance/matrix/validation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Validation"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Validation"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Validation"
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
						"Assets Covariance Matrix"
					],
					"operation": [
						"POST Assets Covariance Matrix Validation"
					]
				}
			}
		},
];
