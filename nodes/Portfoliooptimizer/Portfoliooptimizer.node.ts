import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { assetsAnalysisDescription } from './resources/assets-analysis';
import { assetsCorrelationMatrixDescription } from './resources/assets-correlation-matrix';
import { assetsCovarianceMatrixDescription } from './resources/assets-covariance-matrix';
import { assetsKurtosisDescription } from './resources/assets-kurtosis';
import { assetsPricesDescription } from './resources/assets-prices';
import { assetsReturnsDescription } from './resources/assets-returns';
import { assetsReturnsSimulationDescription } from './resources/assets-returns-simulation';
import { assetsSkewnessDescription } from './resources/assets-skewness';
import { assetsVarianceDescription } from './resources/assets-variance';
import { assetsVolatilityDescription } from './resources/assets-volatility';
import { factorsDescription } from './resources/factors';
import { portfolioAnalysisDescription } from './resources/portfolio-analysis';
import { portfolioAnalysisSharpeRatioDescription } from './resources/portfolio-analysis-sharpe-ratio';
import { portfolioConstructionDescription } from './resources/portfolio-construction';
import { portfolioOptimizationDescription } from './resources/portfolio-optimization';
import { portfolioOptimizationMeanVarianceDescription } from './resources/portfolio-optimization-mean-variance';
import { portfolioSimulationDescription } from './resources/portfolio-simulation';

export class Portfoliooptimizer implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'portfoliooptimizer',
		name: 'N8nDevPortfoliooptimizer',
		icon: { light: 'file:./portfoliooptimizer.png', dark: 'file:./portfoliooptimizer.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Portfolio Optimizer is a Web API to analyze and optimize investment portfolios (collection of financial assets such as stocks, bonds, ETFs, crypto-currencie..',
		defaults: { name: 'portfoliooptimizer' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevPortfoliooptimizerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Assets Analysis",
					"value": "Assets Analysis",
					"description": ""
				},
				{
					"name": "Assets Correlation Matrix",
					"value": "Assets Correlation Matrix",
					"description": ""
				},
				{
					"name": "Assets Covariance Matrix",
					"value": "Assets Covariance Matrix",
					"description": ""
				},
				{
					"name": "Assets Kurtosis",
					"value": "Assets Kurtosis",
					"description": ""
				},
				{
					"name": "Assets Prices",
					"value": "Assets Prices",
					"description": ""
				},
				{
					"name": "Assets Returns",
					"value": "Assets Returns",
					"description": ""
				},
				{
					"name": "Assets Returns Simulation",
					"value": "Assets Returns Simulation",
					"description": ""
				},
				{
					"name": "Assets Skewness",
					"value": "Assets Skewness",
					"description": ""
				},
				{
					"name": "Assets Variance",
					"value": "Assets Variance",
					"description": ""
				},
				{
					"name": "Assets Volatility",
					"value": "Assets Volatility",
					"description": ""
				},
				{
					"name": "Factors",
					"value": "Factors",
					"description": ""
				},
				{
					"name": "Portfolio Analysis",
					"value": "Portfolio Analysis",
					"description": ""
				},
				{
					"name": "Portfolio Analysis Sharpe Ratio",
					"value": "Portfolio Analysis Sharpe Ratio",
					"description": ""
				},
				{
					"name": "Portfolio Construction",
					"value": "Portfolio Construction",
					"description": ""
				},
				{
					"name": "Portfolio Optimization",
					"value": "Portfolio Optimization",
					"description": ""
				},
				{
					"name": "Portfolio Optimization Mean Variance",
					"value": "Portfolio Optimization Mean Variance",
					"description": ""
				},
				{
					"name": "Portfolio Simulation",
					"value": "Portfolio Simulation",
					"description": ""
				}
			],
			"default": ""
		},
		...assetsAnalysisDescription,
		...assetsCorrelationMatrixDescription,
		...assetsCovarianceMatrixDescription,
		...assetsKurtosisDescription,
		...assetsPricesDescription,
		...assetsReturnsDescription,
		...assetsReturnsSimulationDescription,
		...assetsSkewnessDescription,
		...assetsVarianceDescription,
		...assetsVolatilityDescription,
		...factorsDescription,
		...portfolioAnalysisDescription,
		...portfolioAnalysisSharpeRatioDescription,
		...portfolioConstructionDescription,
		...portfolioOptimizationDescription,
		...portfolioOptimizationMeanVarianceDescription,
		...portfolioSimulationDescription
		],
	};
}
