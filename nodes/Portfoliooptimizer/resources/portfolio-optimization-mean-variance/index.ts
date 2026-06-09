import type { INodeProperties } from 'n8n-workflow';

export const portfolioOptimizationMeanVarianceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					]
				}
			},
			"options": [
				{
					"name": "POST Portfolio Optimization Maximum Return",
					"value": "POST Portfolio Optimization Maximum Return",
					"action": "Maximum Return Portfolio",
					"description": "Compute the asset weights of the maximum return portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-return"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Return Diversified",
					"value": "POST Portfolio Optimization Maximum Return Diversified",
					"action": "Diversified Maximum Return Portfolio",
					"description": "Compute the asset weights of the diversified maximum return portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-return/diversified"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Return Subset Resampling Based",
					"value": "POST Portfolio Optimization Maximum Return Subset Resampling Based",
					"action": "Subset Resampling-Based Maximum Return Portfolio",
					"description": "Compute the asset weights of the subset resampling-based maximum return portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-return/subset-resampling-based"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Sharpe Ratio",
					"value": "POST Portfolio Optimization Maximum Sharpe Ratio",
					"action": "Maximum Sharpe Ratio Portfolio",
					"description": "Compute the asset weights of the maximum Sharpe ratio portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-sharpe-ratio"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Sharpe Ratio Diversified",
					"value": "POST Portfolio Optimization Maximum Sharpe Ratio Diversified",
					"action": "Diversified Maximum Sharpe Ratio Portfolio",
					"description": "Compute the asset weights of the diversified maximum Sharpe ratio portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-sharpe-ratio/diversified"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based",
					"value": "POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based",
					"action": "Subset Resampling-Based Maximum Sharpe Ratio Portfolio",
					"description": "Compute the asset weights of the susbet resampling-based maximum Sharpe ratio portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Mean Variance Efficient",
					"value": "POST Portfolio Optimization Mean Variance Efficient",
					"action": "Mean-Variance Efficient Portfolio",
					"description": "Compute the asset weights of a mean-variance efficient portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\n> A mean-variance efficient portfolio is a portfolio belonging to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier).\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/mean-variance-efficient"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Mean Variance Efficient Diversified",
					"value": "POST Portfolio Optimization Mean Variance Efficient Diversified",
					"action": "Diversified Mean-Variance Efficient Portfolio",
					"description": "Compute the asset weights of a diversified mean-variance efficient portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\n> A diversified mean-variance efficient portfolio does NOT belong to [the mean-variance efficient frontier](#post-/portfolio/analysis/mean-variance/efficient-frontier), but is close to this frontier.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/mean-variance-efficient/diversified"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based",
					"value": "POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based",
					"action": "Subset Resampling-Based Mean-Variance Efficient Portfolio",
					"description": "Compute the asset weights of a subset resampling-based  mean-variance efficient portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/mean-variance-efficient/subset-resampling-based"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Minimum Variance",
					"value": "POST Portfolio Optimization Minimum Variance",
					"action": "Minimum Variance Portfolio",
					"description": "Compute the asset weights of the minimum variance portfolio, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/minimum-variance"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Minimum Variance Diversified",
					"value": "POST Portfolio Optimization Minimum Variance Diversified",
					"action": "Diversified Minimum Variance Portfolio",
					"description": "Compute the asset weights of the diversified minimum variance portfolio, as defined in the first reference, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nThe diversification measure used in the optimization procedure is the [Herfindahl-Hirschman Index](https://en.wikipedia.org/wiki/Herfindahl%E2%80%93Hirschman_index) of the assets weights.\n\nReferences\n * [Alejandro Corvalan, 2005. Well Diversified Efficient Portfolios, Working Papers Central Bank of Chile 336, Central Bank of Chile](https://ideas.repec.org/p/chb/bcchwp/336.html)\n * [Bouchaud, Jean-Philippe and Potters, Marc and Aguilar, Jean-Pierre, Missing Information and Asset Allocation, arXiv, 1997](https://arxiv.org/abs/cond-mat/9707042)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/minimum-variance/diversified"
						}
					}
				},
				{
					"name": "POST Portfolio Optimization Minimum Variance Subset Resampling Based",
					"value": "POST Portfolio Optimization Minimum Variance Subset Resampling Based",
					"action": "Subset Resampling-Based Minimum Variance Portfolio",
					"description": "Compute the asset weights of the subset resampling-based minimum variance portfolio, following the methodology described in the first and the second references, optionally subject to:  \n* Minimum and maximum weights constraints\n* Maximum group weights constraints\n* Minimum and maximum portfolio exposure constraints\n\nReferences\n * [CSSA, Random Subspace Optimization (RSO)](https://cssanalytics.wordpress.com/2013/10/06/random-subspace-optimization-rso/)\n * [Subset Optimization for Asset Allocation,Benjamin J. Gillen](https://www.bengillen.com/uploads/1/2/3/8/123891022/subsets.pdf)\n * Harry M. Markowitz, Portfolio Selection, Efficient Diversification of Investments, Second edition, Blackwell Publishers Inc.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/portfolio/optimization/minimum-variance/subset-resampling-based"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-return",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return"
					]
				}
			}
		},
		{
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-return/diversified",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Diversified"
					]
				}
			}
		},
		{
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Diversified"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"deltaReturn\": 0.1,\n  \"deltaVolatility\": 0.1,\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Diversified"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-return/subset-resampling-based",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
					]
				}
			}
		},
		{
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios",
			"name": "subsetPortfolios",
			"type": "number",
			"default": 128,
			"description": "The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling",
			"routing": {
				"send": {
					"property": "subsetPortfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Aggregation Method",
			"name": "subsetPortfoliosAggregationMethod",
			"type": "options",
			"default": "average",
			"description": "The method to aggregate the subset portfolios",
			"options": [
				{
					"name": "Average",
					"value": "average"
				},
				{
					"name": "Median",
					"value": "median"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosAggregationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Enumeration Method",
			"name": "subsetPortfoliosEnumerationMethod",
			"type": "options",
			"default": "randomSampling",
			"description": "The method to enumerate the subset portfolios",
			"options": [
				{
					"name": "Complete",
					"value": "complete"
				},
				{
					"name": "Random Sampling",
					"value": "randomSampling"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosEnumerationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Size",
			"name": "subsetSize",
			"type": "number",
			"default": 0,
			"description": "The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets",
			"routing": {
				"send": {
					"property": "subsetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Return Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-sharpe-ratio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-sharpe-ratio/diversified",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"deltaReturn\": 0.1,\n  \"deltaVolatility\": 0.1,\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Diversified"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/maximum-sharpe-ratio/subset-resampling-based",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios",
			"name": "subsetPortfolios",
			"type": "number",
			"default": 128,
			"description": "The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling",
			"routing": {
				"send": {
					"property": "subsetPortfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Aggregation Method",
			"name": "subsetPortfoliosAggregationMethod",
			"type": "options",
			"default": "average",
			"description": "The method to aggregate the subset portfolios",
			"options": [
				{
					"name": "Average",
					"value": "average"
				},
				{
					"name": "Median",
					"value": "median"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosAggregationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Enumeration Method",
			"name": "subsetPortfoliosEnumerationMethod",
			"type": "options",
			"default": "randomSampling",
			"description": "The method to enumerate the subset portfolios",
			"options": [
				{
					"name": "Complete",
					"value": "complete"
				},
				{
					"name": "Random Sampling",
					"value": "randomSampling"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosEnumerationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Size",
			"name": "subsetSize",
			"type": "number",
			"default": 0,
			"description": "The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets",
			"routing": {
				"send": {
					"property": "subsetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Maximum Sharpe Ratio Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/mean-variance-efficient",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient"
					]
				}
			}
		},
		{
			"required": true,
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/mean-variance-efficient/diversified",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Diversified"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"deltaReturn\": 0.1,\n  \"deltaVolatility\": 0.1,\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Diversified"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/mean-variance-efficient/subset-resampling-based",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
					]
				}
			}
		},
		{
			"required": true,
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios",
			"name": "subsetPortfolios",
			"type": "number",
			"default": 128,
			"description": "The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling",
			"routing": {
				"send": {
					"property": "subsetPortfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Aggregation Method",
			"name": "subsetPortfoliosAggregationMethod",
			"type": "options",
			"default": "average",
			"description": "The method to aggregate the subset portfolios",
			"options": [
				{
					"name": "Average",
					"value": "average"
				},
				{
					"name": "Median",
					"value": "median"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosAggregationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Enumeration Method",
			"name": "subsetPortfoliosEnumerationMethod",
			"type": "options",
			"default": "randomSampling",
			"description": "The method to enumerate the subset portfolios",
			"options": [
				{
					"name": "Complete",
					"value": "complete"
				},
				{
					"name": "Random Sampling",
					"value": "randomSampling"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosEnumerationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Size",
			"name": "subsetSize",
			"type": "number",
			"default": 0,
			"description": "The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets",
			"routing": {
				"send": {
					"property": "subsetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Mean Variance Efficient Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/minimum-variance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/minimum-variance/diversified",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Diversified"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "constraints",
			"type": "json",
			"default": "{\n  \"assetsGroups\": [\n    [\n      null\n    ]\n  ],\n  \"assetsGroupsMatrix\": [\n    [\n      null\n    ]\n  ],\n  \"deltaReturn\": 0.1,\n  \"deltaVolatility\": 0.1,\n  \"maximumAssetsGroupsWeights\": [\n    null\n  ],\n  \"maximumAssetsWeights\": [\n    null\n  ],\n  \"maximumPortfolioExposure\": 1,\n  \"minimumAssetsWeights\": [\n    null\n  ],\n  \"minimumPortfolioExposure\": 1\n}",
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Diversified"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Diversified"
					]
				}
			}
		},
		{
			"displayName": "POST /portfolio/optimization/minimum-variance/subset-resampling-based",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios",
			"name": "subsetPortfolios",
			"type": "number",
			"default": 128,
			"description": "The number of subset portfolios to compute; only applicable if the enumeration method for the subset portfolios is random sampling",
			"routing": {
				"send": {
					"property": "subsetPortfolios",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Aggregation Method",
			"name": "subsetPortfoliosAggregationMethod",
			"type": "options",
			"default": "average",
			"description": "The method to aggregate the subset portfolios",
			"options": [
				{
					"name": "Average",
					"value": "average"
				},
				{
					"name": "Median",
					"value": "median"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosAggregationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Portfolios Enumeration Method",
			"name": "subsetPortfoliosEnumerationMethod",
			"type": "options",
			"default": "randomSampling",
			"description": "The method to enumerate the subset portfolios",
			"options": [
				{
					"name": "Complete",
					"value": "complete"
				},
				{
					"name": "Random Sampling",
					"value": "randomSampling"
				}
			],
			"routing": {
				"send": {
					"property": "subsetPortfoliosEnumerationMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
					]
				}
			}
		},
		{
			"displayName": "Subset Size",
			"name": "subsetSize",
			"type": "number",
			"default": 0,
			"description": "The number of assets to include in each subset portfolio; defaults to a value of order the square root of the total number of assets",
			"routing": {
				"send": {
					"property": "subsetSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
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
						"Portfolio Optimization Mean Variance"
					],
					"operation": [
						"POST Portfolio Optimization Minimum Variance Subset Resampling Based"
					]
				}
			}
		},
];
