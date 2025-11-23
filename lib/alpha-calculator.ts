/**
 * Alpha Calculator
 * 
 * Calculates Alpha according to the evaluation framework:
 * α = (NAV_strat(T) - NAV_bench(T)) / NAV_bench(T)
 * 
 * Reference: frontend/public/ALA_hackathon (3).pdf, Section 4 "Evaluation Metric"
 * 
 * The benchmark is a static Uniswap V3 position with f=0.003 (0.3%),
 * no rehypothecation, and standard gas costs only for initialization.
 */

/**
 * Calculate Alpha from strategy and benchmark NAVs
 * @param strategyNAV - Net Asset Value of the ALA strategy at time T
 * @param benchmarkNAV - Net Asset Value of the benchmark at time T
 * @returns Alpha as decimal (e.g., 0.05 = 5% outperformance)
 */
export function calculateAlpha(strategyNAV: number, benchmarkNAV: number): number {
  if (benchmarkNAV <= 0) {
    return 0;
  }
  return (strategyNAV - benchmarkNAV) / benchmarkNAV;
}

/**
 * Convert alpha decimal to percentage
 * @param alpha - Alpha as decimal
 * @returns Alpha as percentage (e.g., 0.05 -> 5)
 */
export function alphaToPercent(alpha: number): number {
  return alpha * 100;
}

/**
 * Format alpha for display
 * @param alpha - Alpha as decimal
 * @param showDecimal - Whether to show decimal value
 * @returns Formatted string
 */
export function formatAlpha(alpha: number, showDecimal: boolean = false): string {
  const percent = alphaToPercent(alpha);
  if (showDecimal) {
    return `${percent.toFixed(2)}% (α = ${alpha.toFixed(6)})`;
  }
  return `${percent.toFixed(2)}%`;
}

