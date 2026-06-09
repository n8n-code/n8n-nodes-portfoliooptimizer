import type { INodeProperties } from 'n8n-workflow';

export const portfolioOptimizationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					]
				}
			},
			"options": [
				{
					"name": "POST Portfolio Optimization Equal Risk Contributions",
					"value": "POST Portfolio Optimization Equal Risk Contributions",
					"action": "Equal Risk Contributions Portfolio",
					"description": "Compute the asset weights of the equal risk contributions portfolio, optionally subject to:  \n* Minimum and maximum weights constraints  \n\nReferences\n * [Richard, Jean-Charles and Roncalli, Thierry, Constrained Risk Budgeting Portfolios: Theory, Algorithms, Applications & Puzzles](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3331184)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/equal-risk-contributions"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Equal Sharpe Ratio Contributions",
					"value": "POST Portfolio Optimization Equal Sharpe Ratio Contributions",
					"action": "Equal Sharpe Ratio Contributions Portfolio",
					"description": "Compute the asset weights of the equal Sharpe Ratio contributions portfolio.\n\nReferences\n * [Andreas Steiner, Sharpe Ratio Contribution and Attribution Analysis](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1839166\")\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/equal-sharpe-ratio-contributions"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Equal Volatility Weighted",
					"value": "POST Portfolio Optimization Equal Volatility Weighted",
					"action": "Equal Volatility Weighted Portfolio",
					"description": "Compute the asset weights of the equal volatility-weighted portfolio.\n\nReferences\n * [Tristan Froidure, Khalid Jalalzai and Yves Choueifaty, Portfolio Rho-Representativity, International Journal of Theoretical and Applied FinanceVol. 22, No. 07, 1950034 (2019)](https://www.worldscientific.com/doi/10.1142/S0219024919500341)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/equal-volatility-weighted"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Equal Weighted",
					"value": "POST Portfolio Optimization Equal Weighted",
					"action": "Equal Weighted Portfolio",
					"description": "Compute the asset weights of the equal-weighted portfolio.\n\nReferences\n * [Victor DeMiguel and al., Optimal Versus Naive Diversification: How Inefficient is the 1/N Portfolio Strategy?](https://academic.oup.com/rfs/article-abstract/22/5/1915/1592901?redirectedFrom=fulltext)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/equal-weighted"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Hierarchical Risk Parity",
					"value": "POST Portfolio Optimization Hierarchical Risk Parity",
					"action": "Hierarchical Risk Parity Portfolio",
					"description": "Compute the asset weights of the hierarchical risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Lopez de Prado, M. (2016). Building diversified portfolios that outperform out-of-sample. Journal of Portfolio Management, 42(4), 59–69](https://jpm.pm-research.com/content/42/4/59)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/hierarchical-risk-parity"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Hierarchical Risk Parity Clustering Based",
					"value": "POST Portfolio Optimization Hierarchical Risk Parity Clustering Based",
					"action": "Hierarchical Clustering-Based Risk Parity Portfolio",
					"description": "Compute the asset weights of the hierarchical clustering-based risk parity portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Machine Learning for Asset Management: New Developments and Financial Applications, Emmanuel Jurczenko, Chapter 9, Harald Lohre,Carsten Rother,Kilian Axel Schäfer, Hierarchical Risk Parity: Accounting for Tail Dependencies in Multi-asset Multi-factor Allocations](https://onlinelibrary.wiley.com/doi/10.1002/9781119751182.ch9)\n * [Thomas Raffinot, Hierarchical Clustering-Based Asset Allocation, The Journal of Portfolio Management Multi-Asset Special Issue 2018, 44 (2) 89-99](https://jpm.pm-research.com/content/44/2/89.abstract)\n * [Raffinot, Thomas, The Hierarchical Equal Risk Contribution Portfolio](https://ssrn.com/abstract=3237540)\n * [Johann Pfitzinger & Nico Katzke, 2019. A constrained hierarchical risk parity algorithm with cluster-based capital allocation. Working Papers 14/2019, Stellenbosch University, Department of Economics](https://ideas.repec.org/p/sza/wpaper/wpapers328.html)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/hierarchical-risk-parity/clustering-based"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Inverse Variance Weighted",
					"value": "POST Portfolio Optimization Inverse Variance Weighted",
					"action": "Inverse Variance Weighted Portfolio",
					"description": "Compute the asset weights of the inverse variance-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/inverse-variance-weighted"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Inverse Volatility Weighted",
					"value": "POST Portfolio Optimization Inverse Volatility Weighted",
					"action": "Inverse Volatility Weighted Portfolio",
					"description": "Compute the asset weights of the inverse volatility-weighted portfolio.\n\nReferences\n * [Raul Leote de Carvalho and al., Demystifying Equity Risk-Based Strategies: A Simple Alpha Plus Beta Description](https://doi.org/10.3905/jpm.2012.38.3.056)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/inverse-volatility-weighted"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Market Capitalization Weighted",
					"value": "POST Portfolio Optimization Market Capitalization Weighted",
					"action": "Market Capitalization Weighted Portfolio",
					"description": "Compute the asset weights of the market capitalization-weighted portfolio.\n\nReferences\n * [Wikipedia, Capitalization-weighted Index](https://en.wikipedia.org/wiki/Capitalization-weighted_index)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/market-capitalization-weighted"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Decorrelation",
					"value": "POST Portfolio Optimization Maximum Decorrelation",
					"action": "Maximum Decorrelation Portfolio",
					"description": "Compute the asset weights of the maximum decorrelation portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [F. Goltz, S. Sivasubramanian, Scientific Beta Maximum Decorrelation Indices](http://www.scientificbeta.com/download/file/scientific-beta-max-decorrelation-indices)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-decorrelation"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Ulcer Performance Index",
					"value": "POST Portfolio Optimization Maximum Ulcer Performance Index",
					"action": "Maximum Ulcer Performance Index Portfolio",
					"description": "Compute the asset weights of the maximum Ulcer Performance Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nNotes:  \n* This endpoint will return an error if the maximum Ulcer Performance Index portfolio has a negative Ulcer Performance Index\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-ulcer-performance-index"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Minimum Correlation",
					"value": "POST Portfolio Optimization Minimum Correlation",
					"action": "Minimum Correlation Portfolio",
					"description": "Compute the asset weights of the (heuristic) minimum correlation portfolio, which is a portfolio built using the Minimum Correlation Algorithm discovered by [David Varadi](https://cssanalytics.wordpress.com/).\n\nReferences\n * [CSSA, Minimum Correlation Algorithm Paper Release](https://cssanalytics.wordpress.com/2012/09/21/minimum-correlation-algorithm-paper-release/)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/minimum-correlation"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Minimum Ulcer Index",
					"value": "POST Portfolio Optimization Minimum Ulcer Index",
					"action": "Minimum Ulcer Index Portfolio",
					"description": "Compute the asset weights of the minimum Ulcer Index portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Peter G. Martin, Ulcer Index, An Alternative Approach to the Measurement of Investment Risk & Risk-Adjusted Performance](http://www.tangotools.com/ui/ui.htm)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Portfolio Optimization with Drawdown Constraints, Supply Chain and Finance, p 209-228](https://doi.org/10.1142/9789812562586_0013)\n * [A. Chekhlov, S. Uryasev, M. Zabarankin, Drawdown Measure in Portfolio Optimization, International Journal of Theoretical and Applied FinanceVol. 08, No. 01, pp. 13-58 (2005)](https://www.worldscientific.com/doi/10.1142/S0219024905002767)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/minimum-ulcer-index"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Most Diversified",
					"value": "POST Portfolio Optimization Most Diversified",
					"action": "Most Diversified Portfolio",
					"description": "Compute the asset weights of the most diversified portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [Yves Choueifaty and Yves Coignard, Toward Maximum Diversification, The Journal of Portfolio Management Fall 2008, 35 (1) 40-51](https://doi.org/10.3905/JPM.2008.35.1.40)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/most-diversified"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /portfolio/optimization/equal-risk-contributions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Risk Contributions"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Risk Contributions"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Risk Contributions"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"minimumAssetsWeights\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Risk Contributions"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Risk Contributions"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/equal-sharpe-ratio-contributions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Sharpe Ratio Contributions"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Sharpe Ratio Contributions"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Sharpe Ratio Contributions"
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
			"description": "assetsReturns[i] is the arithmetic return of asset i",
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Sharpe Ratio Contributions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Risk Free Rate",
			"name": "riskFreeRate",
			"type": "number",
			"default": 0,
			"description": "The risk free rate",
			"routing": {
				"send": {
					"property": "riskFreeRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Sharpe Ratio Contributions"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Sharpe Ratio Contributions"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/equal-volatility-weighted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Volatility Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Volatility Weighted"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Volatilities",
			"name": "assetsVolatilities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsVolatilities[i] is the volatility of the asset i",
			"routing": {
				"send": {
					"property": "assetsVolatilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Volatility Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Volatility Weighted"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/equal-weighted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Equal Weighted"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/hierarchical-risk-parity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
					]
				}
			}
		},
		{
			"displayName": "Clustering Method",
			"name": "clusteringMethod",
			"type": "options",
			"default": "singleLinkage",
			"description": "The hierarchical clustering method to use",
			"options": [
				{
					"name": "Single Linkage",
					"value": "singleLinkage"
				},
				{
					"name": "Average Linkage",
					"value": "averageLinkage"
				},
				{
					"name": "Complete Linkage",
					"value": "completeLinkage"
				},
				{
					"name": "Ward Linkage",
					"value": "wardLinkage"
				}
			],
			"routing": {
				"send": {
					"property": "clusteringMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
					]
				}
			}
		},
		{
			"displayName": "Clustering Ordering",
			"name": "clusteringOrdering",
			"type": "options",
			"default": "r-hclust",
			"description": "The order to impose on the hierarchical clustering tree leaves",
			"options": [
				{
					"name": "R Hclust",
					"value": "r-hclust"
				},
				{
					"name": "Optimal",
					"value": "optimal"
				}
			],
			"routing": {
				"send": {
					"property": "clusteringOrdering",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/hierarchical-risk-parity/clustering-based",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "Across Cluster Allocation Method",
			"name": "acrossClusterAllocationMethod",
			"type": "options",
			"default": "equalWeighting",
			"description": "The allocation method to use across clusters",
			"options": [
				{
					"name": "Equal Weighting",
					"value": "equalWeighting"
				},
				{
					"name": "Inverse Volatility",
					"value": "inverseVolatility"
				},
				{
					"name": "Inverse Variance",
					"value": "inverseVariance"
				}
			],
			"routing": {
				"send": {
					"property": "acrossClusterAllocationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "Clustering Method",
			"name": "clusteringMethod",
			"type": "options",
			"default": "wardLinkage",
			"description": "The hierarchical clustering method to use",
			"options": [
				{
					"name": "Single Linkage",
					"value": "singleLinkage"
				},
				{
					"name": "Average Linkage",
					"value": "averageLinkage"
				},
				{
					"name": "Complete Linkage",
					"value": "completeLinkage"
				},
				{
					"name": "Ward Linkage",
					"value": "wardLinkage"
				}
			],
			"routing": {
				"send": {
					"property": "clusteringMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "Clustering Ordering",
			"name": "clusteringOrdering",
			"type": "options",
			"default": "r-hclust",
			"description": "The order to impose on the hierarchical clustering tree leaves",
			"options": [
				{
					"name": "R Hclust",
					"value": "r-hclust"
				},
				{
					"name": "Optimal",
					"value": "optimal"
				}
			],
			"routing": {
				"send": {
					"property": "clusteringOrdering",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "Clusters",
			"name": "clusters",
			"type": "number",
			"default": 0,
			"description": "The number of clusters to use in the hierarchical clustering tree; if not provided, the number of clusters to use is computed using the gap statistic method, as described in the first reference",
			"routing": {
				"send": {
					"property": "clusters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "Within Cluster Allocation Method",
			"name": "withinClusterAllocationMethod",
			"type": "options",
			"default": "equalWeighting",
			"description": "The allocation method to use within clusters",
			"options": [
				{
					"name": "Equal Weighting",
					"value": "equalWeighting"
				},
				{
					"name": "Inverse Volatility",
					"value": "inverseVolatility"
				},
				{
					"name": "Inverse Variance",
					"value": "inverseVariance"
				}
			],
			"routing": {
				"send": {
					"property": "withinClusterAllocationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Hierarchical Risk Parity Clustering Based"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/inverse-variance-weighted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Variance Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Variance Weighted"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Variances",
			"name": "assetsVariances",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsVariances[i] is the variance of the asset i",
			"routing": {
				"send": {
					"property": "assetsVariances",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Variance Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Variance Weighted"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/inverse-volatility-weighted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Volatility Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Volatility Weighted"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Volatilities",
			"name": "assetsVolatilities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsVolatilities[i] is the volatility of the asset i",
			"routing": {
				"send": {
					"property": "assetsVolatilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Volatility Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Inverse Volatility Weighted"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/market-capitalization-weighted",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Market Capitalization Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Market Capitalization Weighted"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Market Capitalizations",
			"name": "assetsMarketCapitalizations",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsMarketCapitalizations[i] is the market capitalization of the asset i",
			"routing": {
				"send": {
					"property": "assetsMarketCapitalizations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Market Capitalization Weighted"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Market Capitalization Weighted"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-decorrelation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Decorrelation"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Decorrelation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Correlation Matrix",
			"name": "assetsCorrelationMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsCorrelationMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Decorrelation"
					]
				}
			}
		},
		{
			"displayName": "Assets Returns",
			"name": "assetsReturns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsReturns[i] is the arithmetic return of asset i",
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Decorrelation"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Decorrelation"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Decorrelation"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-ulcer-performance-index",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Ulcer Performance Index"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Ulcer Performance Index"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Ulcer Performance Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Risk Free Rate",
			"name": "riskFreeRate",
			"type": "number",
			"default": 0,
			"description": "The risk free rate",
			"routing": {
				"send": {
					"property": "riskFreeRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Ulcer Performance Index"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Ulcer Performance Index"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/minimum-correlation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Correlation"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Correlation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Correlation Matrix",
			"name": "assetsCorrelationMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsCorrelationMatrix[i][j] is the correlation between the asset i and the asset j; required if assetsReturns is not provided",
			"routing": {
				"send": {
					"property": "assetsCorrelationMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Correlation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Volatilities",
			"name": "assetsVolatilities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsVariances[i] is the volatility of the asset i; required if assetsCorrelationMatrix is provided and assetsVariances is not provided",
			"routing": {
				"send": {
					"property": "assetsVolatilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Correlation"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Correlation"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/minimum-ulcer-index",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Ulcer Index"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Ulcer Index"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Ulcer Index"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Ulcer Index"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/most-diversified",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Most Diversified"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Most Diversified"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Most Diversified"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
			"routing": {
				"send": {
					"property": "constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Most Diversified"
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
						"Portfolio Optimization"
					],
					"operation": [
						"POST Portfolio Optimization Most Diversified"
					]
				}
			}
		},
];
