import type { INodeProperties } from 'n8n-workflow';

export const assetsReturnsSimulationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Returns Simulation Bootstrap",
					"value": "POST Assets Returns Simulation Bootstrap",
					"action": "Bootstrap",
					"description": "Simulate the return(s) of one or several asset(s) for one or several time period(s) using a bootstrap method.\n\nReferences\n* [Efron, B. (1979), Bootstrap methods: Another look at the jackknife, The Annals of Statistics 7, 1-26](https://projecteuclid.org/journals/annals-of-statistics/volume-7/issue-1/Bootstrap-Methods-Another-Look-at-the-Jackknife/10.1214/aos/1176344552.full)\n* [Politis, D. N. and Romano, J. P., A circular block resampling procedure for stationary data, in R. Lepage and L. Billard, eds, Exploring the Limits of Bootstrap, Wiley, New York, pp. 263-270](https://statistics.stanford.edu/technical-reports/circular-block-resampling-procedure-stationary-data)\n* [Politis, D. N. and Romano, J. P., The stationary bootstrap, Journal of the American Statistical Association 89, 1303-1313](https://www.jstor.org/stable/2290993)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/returns/simulation/bootstrap"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/returns/simulation/bootstrap",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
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
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
					]
				}
			}
		},
		{
			"displayName": "Bootstrap Average Block Length",
			"name": "bootstrapAverageBlockLength",
			"type": "number",
			"default": 0,
			"description": "The average length of the blocks to use in case the bootstrap method is 'stationaryBlock', in time periods; if not provided, defaults to the inverse of 3.15 * the common length of the assetReturns arrays^1/3",
			"routing": {
				"send": {
					"property": "bootstrapAverageBlockLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
					]
				}
			}
		},
		{
			"displayName": "Bootstrap Block Length",
			"name": "bootstrapBlockLength",
			"type": "number",
			"default": 0,
			"description": "The length of the blocks to use in case the bootstrap method is 'circularBlock', in time periods; if not provided, defaults to [3.15 * the common length of the assetReturns arrays^1/3]",
			"routing": {
				"send": {
					"property": "bootstrapBlockLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
					]
				}
			}
		},
		{
			"displayName": "Bootstrap Method",
			"name": "bootstrapMethod",
			"type": "options",
			"default": "stationaryBlock",
			"description": "The bootstrap method to use",
			"options": [
				{
					"name": "Iid",
					"value": "iid"
				},
				{
					"name": "Circular Block",
					"value": "circularBlock"
				},
				{
					"name": "Stationary Block",
					"value": "stationaryBlock"
				}
			],
			"routing": {
				"send": {
					"property": "bootstrapMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
					]
				}
			}
		},
		{
			"displayName": "Simulations",
			"name": "simulations",
			"type": "number",
			"default": 25,
			"description": "The number of simulations to perform",
			"routing": {
				"send": {
					"property": "simulations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
					]
				}
			}
		},
		{
			"displayName": "Simulations Length",
			"name": "simulationsLength",
			"type": "number",
			"default": 0,
			"description": "The number of time period(s) to simulate per simulation; if not provided, defaults to the common length of the assetReturns arrays",
			"routing": {
				"send": {
					"property": "simulationsLength",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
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
						"Assets Returns Simulation"
					],
					"operation": [
						"POST Assets Returns Simulation Bootstrap"
					]
				}
			}
		},
];
