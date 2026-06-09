import type { INodeProperties } from 'n8n-workflow';

export const assetsCorrelationMatrixDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					]
				}
			},
			"options": [
				{
					"name": "POST Assets Correlation Matrix",
					"value": "POST Assets Correlation Matrix",
					"action": "Correlation Matrix",
					"description": "Compute the Pearson asset correlation matrix from either:  \n* The asset returns\n* The asset covariance matrix\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Bounds",
					"value": "POST Assets Correlation Matrix Bounds",
					"action": "Correlation Matrix Bounds",
					"description": "Compute the lower bounds and the upper bounds of an asset correlation matrix associated to a given group of assets.\n \n References\n * [Kawee Numpacharoen & Kornkanok Bunwong (2013) Boundaries of Correlation Adjustment with Applications to Financial Risk Management, Applied Mathematical Finance, 20:4, 403-414](http://dx.doi.org/10.1080/1350486X.2012.723517).\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/bounds"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Denoised",
					"value": "POST Assets Correlation Matrix Denoised",
					"action": "Denoised Correlation Matrix",
					"description": "Compute a denoised asset correlation matrix, using one of the following methods:\n * The eigenvalues clipping method, described in the first reference, which is based on random matrix theory\n \n References\n * [Laurent Laloux, Pierre Cizeau, Jean-Philippe Bouchaud, and Marc Potters, Noise Dressing of Financial Correlation Matrices, Phys. Rev. Lett. 83, 1467](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.83.1467)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/denoised"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Distance",
					"value": "POST Assets Correlation Matrix Distance",
					"action": "Correlation Matrix Distance",
					"description": "Compute the distance between an asset correlation matrix and a reference correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the first reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the second reference\n\n References\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/distance"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Effective Rank",
					"value": "POST Assets Correlation Matrix Effective Rank",
					"action": "Correlation Matrix Effective Rank",
					"description": "Compute the effective rank of an asset correlation matrix.\n\nReferences\n* [Olivier Roy and Martin Vetterli, The effective rank: A measure of effective dimensionality, 15th European Signal Processing Conference, 2007](https://ieeexplore.ieee.org/document/7098875)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/effective-rank"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Informativeness",
					"value": "POST Assets Correlation Matrix Informativeness",
					"action": "Correlation Matrix Informativeness",
					"description": "Compute the informativeness of an asset correlation matrix, using one of the following distance metrics:\n* Euclidean distance (default), which is the distance induced by [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm)\n* Correlation matrix distance, defined in the second reference, which corresponds to [the cosine distance](https://en.wikipedia.org/wiki/Cosine_similarity) between the two vectorized asset correlation matrices\n* Bures distance, defined in the third reference\n\n References\n * [Austin J. Brockmeier and Tingting Mu and Sophia Ananiadou and John Y. Goulermas, Quantifying the Informativeness of Similarity Measurements, Journal of Machine Learning Research, 2017](http://jmlr.org/papers/v18/16-296.html)\n * [M. Herdin, N. Czink, H. Ozcelik and E. Bonek, Correlation matrix distance, a meaningful measure for evaluation of non-stationary MIMO channels, 2005 IEEE 61st Vehicular Technology Conference, 2005, pp. 136-140 Vol. 1](https://ieeexplore.ieee.org/document/1543265)\n * [Rajendra Bhatia, Tanvi Jain, Yongdo Lim, On the Bures–Wasserstein distance between positive definite matrices, Expositiones Mathematicae, Volume 37, Issue 2, 2019](https://www.sciencedirect.com/science/article/pii/S0723086918300021)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/informativeness"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Nearest",
					"value": "POST Assets Correlation Matrix Nearest",
					"action": "Nearest Correlation Matrix",
					"description": "Compute the _closest_ - in terms of [the Frobenius norm](https://en.wikipedia.org/wiki/Matrix_norm#Frobenius_norm) - asset correlation matrix to an approximate asset correlation matrix, optionally keeping a selected number of correlations fixed.\n\nReferences\n* [Nicholas J. Higham, Computing the Nearest Correlation Matrix—A Problem from Finance, IMA J. Numer. Anal. 22, 329–343, 2002.](http://www.maths.manchester.ac.uk/~higham/narep/narep369.pdf)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/nearest"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Random",
					"value": "POST Assets Correlation Matrix Random",
					"action": "Random Correlation Matrix",
					"description": "Generate an asset correlation matrix uniformly at random over the space of positive definite correlation matrices.\n\nReferences\n* [Joe, H., Generating random correlation matrices based on partial correlations. Journal of Multivariate Analysis, 2006, 97, 2177-2189](https://www.sciencedirect.com/science/article/pii/S0047259X05000886)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/random"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Shrinkage",
					"value": "POST Assets Correlation Matrix Shrinkage",
					"action": "Correlation Matrix Shrinkage",
					"description": "Compute an asset correlation matrix as a convex linear combination of an asset correlation matrix and a target correlation matrix, the target correlation matrix being either:  \n * An equicorrelation matrix made of 1\n * An equicorrelation matrix made of 0\n * An equicorrelation matrix made of -1/(n-1), with n the number of assets\n * A provided correlation matrix\n \n References\n * [Steiner, Andreas, Manipulating Valid Correlation Matrices](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1878165)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/shrinkage"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Theory Implied",
					"value": "POST Assets Correlation Matrix Theory Implied",
					"action": "Theory-Implied Correlation Matrix",
					"description": "Compute the theory-implied asset correlation matrix associated with:\n* A hierarchical classification of a universe of assets\n* An asset correlation matrix\n\nReferences\n* [Lopez de Prado, Marcos Estimation of Theory-Implied Correlation Matrices (November 9, 2019)](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3484152)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/theory-implied"
						}
					}
				},
				{
					"name": "POST Assets Correlation Matrix Validation",
					"value": "POST Assets Correlation Matrix Validation",
					"action": "Correlation Matrix Validation",
					"description": "Validate whether a matrix is an asset correlation matrix.\n\nReferences\n* [Wikipedia, Correlation and Dependence](https://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices)\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/assets/correlation/matrix/validation"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /assets/correlation/matrix",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/bounds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Bounds"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Bounds"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Bounds"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Group",
			"name": "assetsGroup",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "assetsGroup[k] is the indexes of the assets belonging to the assets group",
			"routing": {
				"send": {
					"property": "assetsGroup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Bounds"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Bounds"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/denoised",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Denoised"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Denoised"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Denoised"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Correlation Matrix Aspect Ratio",
			"name": "assetsCorrelationMatrixAspectRatio",
			"type": "number",
			"default": 0,
			"description": "The aspect ratio of the asset correlation matrix, defined as the number of assets divided by the number of asset returns per asset used to compute the asset correlation matrix",
			"routing": {
				"send": {
					"property": "assetsCorrelationMatrixAspectRatio",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Denoised"
					]
				}
			}
		},
		{
			"displayName": "Denoising Method",
			"name": "denoisingMethod",
			"type": "options",
			"default": "eigenvaluesClipping",
			"description": "The method used to denoise the asset correlation matrix",
			"options": [
				{
					"name": "Eigenvalues Clipping",
					"value": "eigenvaluesClipping"
				}
			],
			"routing": {
				"send": {
					"property": "denoisingMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Denoised"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Denoised"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/distance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Distance"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Distance"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Distance"
					]
				}
			}
		},
		{
			"displayName": "Distance Metric",
			"name": "distanceMetric",
			"type": "options",
			"default": "euclidean",
			"description": "The distance metric to use to compute the distance between the asset correlation matrix and the reference correlation matrix",
			"options": [
				{
					"name": "Euclidean",
					"value": "euclidean"
				},
				{
					"name": "Correlation Matrix",
					"value": "correlationMatrix"
				},
				{
					"name": "Bures",
					"value": "bures"
				}
			],
			"routing": {
				"send": {
					"property": "distanceMetric",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Distance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reference Correlation Matrix",
			"name": "referenceCorrelationMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "referenceCorrelationMatrix[i][j] is the reference correlation between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "referenceCorrelationMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Distance"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Distance"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/effective-rank",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Effective Rank"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Effective Rank"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Effective Rank"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Effective Rank"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/informativeness",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Informativeness"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Informativeness"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Informativeness"
					]
				}
			}
		},
		{
			"displayName": "Distance Metric",
			"name": "distanceMetric",
			"type": "options",
			"default": "euclidean",
			"description": "The distance metric to use to compute the informativeness of the asset correlation matrix",
			"options": [
				{
					"name": "Euclidean",
					"value": "euclidean"
				},
				{
					"name": "Correlation Matrix",
					"value": "correlationMatrix"
				},
				{
					"name": "Bures",
					"value": "bures"
				}
			],
			"routing": {
				"send": {
					"property": "distanceMetric",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Informativeness"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Informativeness"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/nearest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Nearest"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Nearest"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets Approximate Correlation Matrix",
			"name": "assetsApproximateCorrelationMatrix",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsApproximateCorrelationMatrix[i][i] is the approximate correlation between the asset i and the asset j",
			"routing": {
				"send": {
					"property": "assetsApproximateCorrelationMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Nearest"
					]
				}
			}
		},
		{
			"displayName": "Assets Fixed Correlations",
			"name": "assetsFixedCorrelations",
			"type": "json",
			"default": "[\n  [\n    null\n  ]\n]",
			"description": "assetsFixedCorrelations[k] is the couple of indices (i,j) of the assets i and j for which to keep the approximate correlation assetsApproximateCorrelationMatrix[i][j] fixed",
			"routing": {
				"send": {
					"property": "assetsFixedCorrelations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Nearest"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Nearest"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Random"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Random"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Random"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/shrinkage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Shrinkage"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Shrinkage"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Shrinkage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shrinkage Factor",
			"name": "shrinkageFactor",
			"type": "number",
			"default": 0,
			"description": "The shrinkage factor",
			"routing": {
				"send": {
					"property": "shrinkageFactor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Shrinkage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Equicorrelation Matrix",
			"name": "targetEquicorrelationMatrix",
			"type": "options",
			"default": "minimumEquicorrelationMatrix",
			"description": "The shrinkage target correlation matrix",
			"options": [
				{
					"name": "Minimum Equicorrelation Matrix",
					"value": "minimumEquicorrelationMatrix"
				},
				{
					"name": "Zero Equicorrelation Matrix",
					"value": "zeroEquicorrelationMatrix"
				},
				{
					"name": "Maximum Equicorrelation Matrix",
					"value": "maximumEquicorrelationMatrix"
				}
			],
			"routing": {
				"send": {
					"property": "targetEquicorrelationMatrix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Shrinkage"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Shrinkage"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/theory-implied",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Theory Implied"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assets",
			"name": "assets",
			"type": "json",
			"default": "[\n  {\n    \"assetHierarchicalClassification\": [\n      null\n    ]\n  }\n]",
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Theory Implied"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Theory Implied"
					]
				}
			}
		},
		{
			"displayName": "Clustering Method",
			"name": "clusteringMethod",
			"type": "options",
			"default": "averageLinkage",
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Theory Implied"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Theory Implied"
					]
				}
			}
		},
		{
			"displayName": "POST /assets/correlation/matrix/validation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Validation"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Validation"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Validation"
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
						"Assets Correlation Matrix"
					],
					"operation": [
						"POST Assets Correlation Matrix Validation"
					]
				}
			}
		},
];
