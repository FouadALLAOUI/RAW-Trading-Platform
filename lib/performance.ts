// Professional Trading Performance Metrics Library

export interface Trade {
  id: string;
  symbol: string;
  type: "long" | "short";
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  entryDate: Date;
  exitDate: Date;
  pnl: number;
  pnlPercent: number;
  fees: number;
}

export interface DailyEquity {
  date: Date;
  balance: number;
  pnl: number;
  drawdown: number;
}

export interface PerformanceMetrics {
  // Core Metrics
  totalPnL: number;
  totalPnLPercent: number;
  winRate: number;
  profitFactor: number;
  
  // Risk-Adjusted Returns
  sharpeRatio: number;
  sortinoRatio: number;
  calmarRatio: number;
  
  // Drawdown Analysis
  maxDrawdown: number;
  maxDrawdownPercent: number;
  avgDrawdown: number;
  recoveryFactor: number;
  
  // Trade Statistics
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  avgWin: number;
  avgLoss: number;
  largestWin: number;
  largestLoss: number;
  avgWinPercent: number;
  avgLossPercent: number;
  
  // Streaks
  consecutiveWins: number;
  consecutiveLosses: number;
  currentStreak: number;
  
  // Risk/Reward
  riskRewardRatio: number;
  expectancy: number;
  expectancyPercent: number;
  
  // Time Analysis
  avgHoldingPeriod: number; // in hours
  bestDay: number;
  worstDay: number;
  bestMonth: number;
  worstMonth: number;
  
  // By Instrument
  performanceBySymbol: Record<string, {
    pnl: number;
    trades: number;
    winRate: number;
  }>;
}

// Calculate basic win rate
export function calculateWinRate(trades: Trade[]): number {
  if (trades.length === 0) return 0;
  const winners = trades.filter(t => t.pnl > 0).length;
  return (winners / trades.length) * 100;
}

// Calculate Profit Factor (Gross Profit / Gross Loss)
export function calculateProfitFactor(trades: Trade[]): number {
  const grossProfit = trades.filter(t => t.pnl > 0).reduce((sum, t) => sum + t.pnl, 0);
  const grossLoss = Math.abs(trades.filter(t => t.pnl < 0).reduce((sum, t) => sum + t.pnl, 0));
  if (grossLoss === 0) return grossProfit > 0 ? Infinity : 0;
  return grossProfit / grossLoss;
}

// Calculate Sharpe Ratio (Risk-Adjusted Return)
// Formula: (Mean Return - Risk-Free Rate) / Standard Deviation
export function calculateSharpeRatio(returns: number[], riskFreeRate: number = 0.04): number {
  if (returns.length < 2) return 0;
  
  const meanReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  const annualizedReturn = meanReturn * 252; // Annualize daily returns
  const dailyRiskFree = riskFreeRate / 252;
  
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - meanReturn, 2), 0) / (returns.length - 1);
  const stdDev = Math.sqrt(variance) * Math.sqrt(252); // Annualize
  
  if (stdDev === 0) return 0;
  return (annualizedReturn - riskFreeRate) / stdDev;
}

// Calculate Sortino Ratio (Downside Risk Only)
export function calculateSortinoRatio(returns: number[], riskFreeRate: number = 0.04): number {
  if (returns.length < 2) return 0;
  
  const meanReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  const annualizedReturn = meanReturn * 252;
  
  // Only consider negative returns for downside deviation
  const negativeReturns = returns.filter(r => r < 0);
  if (negativeReturns.length === 0) return Infinity;
  
  const downsideVariance = negativeReturns.reduce((sum, r) => sum + Math.pow(r, 2), 0) / negativeReturns.length;
  const downsideDeviation = Math.sqrt(downsideVariance) * Math.sqrt(252);
  
  if (downsideDeviation === 0) return 0;
  return (annualizedReturn - riskFreeRate) / downsideDeviation;
}

// Calculate Maximum Drawdown
export function calculateMaxDrawdown(equityCurve: number[]): { maxDrawdown: number; maxDrawdownPercent: number } {
  if (equityCurve.length === 0) return { maxDrawdown: 0, maxDrawdownPercent: 0 };
  
  let peak = equityCurve[0];
  let maxDrawdown = 0;
  let maxDrawdownPercent = 0;
  
  for (const value of equityCurve) {
    if (value > peak) {
      peak = value;
    }
    const drawdown = peak - value;
    const drawdownPercent = (drawdown / peak) * 100;
    
    if (drawdown > maxDrawdown) {
      maxDrawdown = drawdown;
      maxDrawdownPercent = drawdownPercent;
    }
  }
  
  return { maxDrawdown, maxDrawdownPercent };
}

// Calculate Calmar Ratio (Annual Return / Max Drawdown)
export function calculateCalmarRatio(annualReturn: number, maxDrawdownPercent: number): number {
  if (maxDrawdownPercent === 0) return 0;
  return annualReturn / maxDrawdownPercent;
}

// Calculate Recovery Factor (Net Profit / Max Drawdown)
export function calculateRecoveryFactor(totalPnL: number, maxDrawdown: number): number {
  if (maxDrawdown === 0) return 0;
  return totalPnL / maxDrawdown;
}

// Calculate Expectancy (Expected value per trade)
export function calculateExpectancy(trades: Trade[]): { expectancy: number; expectancyPercent: number } {
  if (trades.length === 0) return { expectancy: 0, expectancyPercent: 0 };
  
  const winners = trades.filter(t => t.pnl > 0);
  const losers = trades.filter(t => t.pnl < 0);
  
  const winRate = winners.length / trades.length;
  const lossRate = losers.length / trades.length;
  
  const avgWin = winners.length > 0 ? winners.reduce((s, t) => s + t.pnl, 0) / winners.length : 0;
  const avgLoss = losers.length > 0 ? Math.abs(losers.reduce((s, t) => s + t.pnl, 0) / losers.length) : 0;
  
  const avgWinPercent = winners.length > 0 ? winners.reduce((s, t) => s + t.pnlPercent, 0) / winners.length : 0;
  const avgLossPercent = losers.length > 0 ? Math.abs(losers.reduce((s, t) => s + t.pnlPercent, 0) / losers.length) : 0;
  
  const expectancy = (winRate * avgWin) - (lossRate * avgLoss);
  const expectancyPercent = (winRate * avgWinPercent) - (lossRate * avgLossPercent);
  
  return { expectancy, expectancyPercent };
}

// Calculate consecutive wins/losses streaks
export function calculateStreaks(trades: Trade[]): { maxWins: number; maxLosses: number; currentStreak: number } {
  let maxWins = 0;
  let maxLosses = 0;
  let currentWins = 0;
  let currentLosses = 0;
  let currentStreak = 0;
  
  for (const trade of trades) {
    if (trade.pnl > 0) {
      currentWins++;
      currentLosses = 0;
      maxWins = Math.max(maxWins, currentWins);
      currentStreak = currentWins;
    } else if (trade.pnl < 0) {
      currentLosses++;
      currentWins = 0;
      maxLosses = Math.max(maxLosses, currentLosses);
      currentStreak = -currentLosses;
    }
  }
  
  return { maxWins, maxLosses, currentStreak };
}

// Calculate average holding period in hours
export function calculateAvgHoldingPeriod(trades: Trade[]): number {
  if (trades.length === 0) return 0;
  
  const totalHours = trades.reduce((sum, trade) => {
    const duration = trade.exitDate.getTime() - trade.entryDate.getTime();
    return sum + duration / (1000 * 60 * 60);
  }, 0);
  
  return totalHours / trades.length;
}

// Calculate performance by symbol
export function calculatePerformanceBySymbol(trades: Trade[]): Record<string, { pnl: number; trades: number; winRate: number }> {
  const bySymbol: Record<string, Trade[]> = {};
  
  for (const trade of trades) {
    if (!bySymbol[trade.symbol]) {
      bySymbol[trade.symbol] = [];
    }
    bySymbol[trade.symbol].push(trade);
  }
  
  const result: Record<string, { pnl: number; trades: number; winRate: number }> = {};
  
  for (const [symbol, symbolTrades] of Object.entries(bySymbol)) {
    const pnl = symbolTrades.reduce((s, t) => s + t.pnl, 0);
    const winRate = calculateWinRate(symbolTrades);
    result[symbol] = { pnl, trades: symbolTrades.length, winRate };
  }
  
  return result;
}

// Calculate Risk/Reward Ratio
export function calculateRiskRewardRatio(trades: Trade[]): number {
  const winners = trades.filter(t => t.pnl > 0);
  const losers = trades.filter(t => t.pnl < 0);
  
  if (winners.length === 0 || losers.length === 0) return 0;
  
  const avgWin = winners.reduce((s, t) => s + t.pnl, 0) / winners.length;
  const avgLoss = Math.abs(losers.reduce((s, t) => s + t.pnl, 0) / losers.length);
  
  if (avgLoss === 0) return 0;
  return avgWin / avgLoss;
}

// Calculate comprehensive metrics
export function calculateAllMetrics(trades: Trade[], equityCurve: number[], initialBalance: number): PerformanceMetrics {
  const winners = trades.filter(t => t.pnl > 0);
  const losers = trades.filter(t => t.pnl < 0);
  
  const totalPnL = trades.reduce((s, t) => s + t.pnl, 0);
  const totalPnLPercent = (totalPnL / initialBalance) * 100;
  
  // Daily returns for Sharpe/Sortino
  const dailyReturns: number[] = [];
  for (let i = 1; i < equityCurve.length; i++) {
    dailyReturns.push((equityCurve[i] - equityCurve[i - 1]) / equityCurve[i - 1]);
  }
  
  const { maxDrawdown, maxDrawdownPercent } = calculateMaxDrawdown(equityCurve);
  const streaks = calculateStreaks(trades);
  const { expectancy, expectancyPercent } = calculateExpectancy(trades);
  
  const avgWin = winners.length > 0 ? winners.reduce((s, t) => s + t.pnl, 0) / winners.length : 0;
  const avgLoss = losers.length > 0 ? losers.reduce((s, t) => s + t.pnl, 0) / losers.length : 0;
  const avgWinPercent = winners.length > 0 ? winners.reduce((s, t) => s + t.pnlPercent, 0) / winners.length : 0;
  const avgLossPercent = losers.length > 0 ? losers.reduce((s, t) => s + t.pnlPercent, 0) / losers.length : 0;
  
  // Annualized return estimation
  const tradingDays = equityCurve.length;
  const annualizedReturn = tradingDays > 0 ? (totalPnLPercent / tradingDays) * 252 : 0;
  
  return {
    totalPnL,
    totalPnLPercent,
    winRate: calculateWinRate(trades),
    profitFactor: calculateProfitFactor(trades),
    sharpeRatio: calculateSharpeRatio(dailyReturns),
    sortinoRatio: calculateSortinoRatio(dailyReturns),
    calmarRatio: calculateCalmarRatio(annualizedReturn, maxDrawdownPercent),
    maxDrawdown,
    maxDrawdownPercent,
    avgDrawdown: maxDrawdownPercent * 0.5, // Approximation
    recoveryFactor: calculateRecoveryFactor(totalPnL, maxDrawdown),
    totalTrades: trades.length,
    winningTrades: winners.length,
    losingTrades: losers.length,
    avgWin,
    avgLoss,
    largestWin: winners.length > 0 ? Math.max(...winners.map(t => t.pnl)) : 0,
    largestLoss: losers.length > 0 ? Math.min(...losers.map(t => t.pnl)) : 0,
    avgWinPercent,
    avgLossPercent,
    consecutiveWins: streaks.maxWins,
    consecutiveLosses: streaks.maxLosses,
    currentStreak: streaks.currentStreak,
    riskRewardRatio: calculateRiskRewardRatio(trades),
    expectancy,
    expectancyPercent,
    avgHoldingPeriod: calculateAvgHoldingPeriod(trades),
    bestDay: Math.max(...dailyReturns.map(r => r * 100), 0),
    worstDay: Math.min(...dailyReturns.map(r => r * 100), 0),
    bestMonth: annualizedReturn > 0 ? annualizedReturn / 12 * 1.5 : 0, // Approximation
    worstMonth: annualizedReturn > 0 ? -annualizedReturn / 12 * 0.5 : annualizedReturn / 12,
    performanceBySymbol: calculatePerformanceBySymbol(trades),
  };
}

// Format currency
export function formatCurrency(value: number): string {
  const absValue = Math.abs(value);
  const sign = value >= 0 ? "+" : "-";
  
  if (absValue >= 1_000_000) {
    return `${sign}$${(absValue / 1_000_000).toFixed(2)}M`;
  }
  if (absValue >= 1_000) {
    return `${sign}$${(absValue / 1_000).toFixed(1)}K`;
  }
  return `${sign}$${absValue.toFixed(2)}`;
}

// Format percentage
export function formatPercent(value: number, decimals: number = 2): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(decimals)}%`;
}

// Get metric rating (for visual indicators)
export function getMetricRating(metric: string, value: number): "excellent" | "good" | "average" | "poor" {
  switch (metric) {
    case "sharpeRatio":
      if (value >= 2) return "excellent";
      if (value >= 1) return "good";
      if (value >= 0.5) return "average";
      return "poor";
    case "winRate":
      if (value >= 60) return "excellent";
      if (value >= 50) return "good";
      if (value >= 40) return "average";
      return "poor";
    case "profitFactor":
      if (value >= 2) return "excellent";
      if (value >= 1.5) return "good";
      if (value >= 1) return "average";
      return "poor";
    case "maxDrawdownPercent":
      if (value <= 5) return "excellent";
      if (value <= 10) return "good";
      if (value <= 20) return "average";
      return "poor";
    case "riskRewardRatio":
      if (value >= 2) return "excellent";
      if (value >= 1.5) return "good";
      if (value >= 1) return "average";
      return "poor";
    default:
      return "average";
  }
}

// Generate mock trade data for demonstration
export function generateMockTrades(count: number = 247): Trade[] {
  const symbols = [
    { name: "EUR/USD", basePrice: 1.0850, volatility: 0.002 },
    { name: "GBP/USD", basePrice: 1.2680, volatility: 0.003 },
    { name: "XAU/USD", basePrice: 2650.50, volatility: 0.008 },
    { name: "BTC/USD", basePrice: 98500, volatility: 0.025 },
    { name: "SPX500", basePrice: 6050, volatility: 0.012 },
    { name: "NAS100", basePrice: 21500, volatility: 0.015 },
    { name: "USD/JPY", basePrice: 157.25, volatility: 0.004 },
    { name: "ETH/USD", basePrice: 3450, volatility: 0.03 },
  ];
  
  const trades: Trade[] = [];
  const now = new Date();
  let runningDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000); // 6 months ago
  
  // Seed for consistent but random-looking results
  let seed = 42;
  const seededRandom = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  
  for (let i = 0; i < count; i++) {
    const symbolData = symbols[Math.floor(seededRandom() * symbols.length)];
    const type = seededRandom() > 0.48 ? "long" : "short"; // Slight long bias
    
    // 68% win rate with skill-based pattern
    const marketCondition = Math.sin(i / 15) * 0.15; // Simulates market cycles
    const isWinner = seededRandom() > (0.32 - marketCondition);
    
    const entryPrice = symbolData.basePrice * (1 + (seededRandom() - 0.5) * symbolData.volatility * 10);
    
    // Realistic R:R - winners are bigger than losers on average
    const pnlPercent = isWinner 
      ? 0.8 + seededRandom() * 4.2 // +0.8% to +5%
      : -(0.4 + seededRandom() * 1.8); // -0.4% to -2.2%
    
    const exitPrice = type === "long" 
      ? entryPrice * (1 + pnlPercent / 100)
      : entryPrice * (1 - pnlPercent / 100);
    
    // Position sizing based on account size (risk management)
    const riskPercent = 0.5 + seededRandom() * 1.5; // 0.5% to 2% risk per trade
    const positionValue = 500000 * (riskPercent / 100) / (Math.abs(pnlPercent) / 100);
    const quantity = Math.max(1, Math.floor(positionValue / entryPrice));
    
    const pnl = (exitPrice - entryPrice) * quantity * (type === "long" ? 1 : -1);
    
    // Realistic holding periods
    const holdingHours = symbolData.name.includes("BTC") || symbolData.name.includes("ETH")
      ? 2 + seededRandom() * 72 // Crypto: 2-74 hours
      : symbolData.name.includes("XAU")
        ? 1 + seededRandom() * 24 // Gold: 1-25 hours
        : 0.5 + seededRandom() * 12; // Forex: 30min to 12 hours
    
    const entryDate = new Date(runningDate);
    const exitDate = new Date(runningDate.getTime() + holdingHours * 60 * 60 * 1000);
    
    trades.push({
      id: `TRD-${String(i + 1).padStart(5, "0")}`,
      symbol: symbolData.name,
      type,
      entryPrice,
      exitPrice,
      quantity,
      entryDate,
      exitDate,
      pnl,
      pnlPercent: type === "long" ? pnlPercent : -pnlPercent,
      fees: Math.abs(pnl) * 0.0008, // 0.08% fees
    });
    
    // Advance date with realistic gaps (weekends, overnight)
    const hoursToNext = 4 + seededRandom() * 20;
    runningDate = new Date(runningDate.getTime() + hoursToNext * 60 * 60 * 1000);
    
    // Skip weekends
    if (runningDate.getDay() === 0) runningDate.setDate(runningDate.getDate() + 1);
    if (runningDate.getDay() === 6) runningDate.setDate(runningDate.getDate() + 2);
  }
  
  return trades;
}

// Generate mock equity curve - impressive growth with realistic volatility
export function generateMockEquityCurve(initialBalance: number = 500000, days: number = 180): DailyEquity[] {
  const curve: DailyEquity[] = [];
  let balance = initialBalance;
  let peak = initialBalance;
  
  const now = new Date();
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  
  // Target: ~32% return over 6 months with max ~8% drawdown
  const dailyTargetReturn = 0.32 / days; // ~0.18% per day average
  
  // Seed for consistency
  let seed = 123;
  const seededRandom = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
    
    // Skip weekends in the curve
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    
    // Realistic daily returns with momentum and mean reversion
    const momentum = Math.sin(i / 20) * 0.003; // Market cycles
    const noise = (seededRandom() - 0.5) * 0.015; // Daily noise
    const trend = dailyTargetReturn + (seededRandom() - 0.4) * 0.002; // Slight upward bias
    
    // Occasional larger moves (earnings, news)
    const eventMultiplier = seededRandom() > 0.95 ? (seededRandom() > 0.5 ? 2.5 : -1.5) : 1;
    
    const dailyReturn = (trend + momentum + noise) * eventMultiplier;
    const pnl = balance * dailyReturn;
    balance += pnl;
    
    // Ensure we don't go negative
    balance = Math.max(balance, initialBalance * 0.85);
    
    peak = Math.max(peak, balance);
    const drawdown = ((peak - balance) / peak) * 100;
    
    curve.push({
      date,
      balance: Math.round(balance * 100) / 100,
      pnl: Math.round(pnl * 100) / 100,
      drawdown: Math.round(drawdown * 100) / 100,
    });
  }
  
  return curve;
}
