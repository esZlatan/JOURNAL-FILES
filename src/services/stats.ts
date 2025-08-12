/**
 * Stats service for trading journal
 * Provides methods for calculating various statistics on trading data
 */

import { format, startOfWeek, endOfWeek, parseISO, isWithinInterval } from 'date-fns';

/**
 * Trade outcome type
 */
export enum TradeOutcome {
  WIN = 'win',
  LOSS = 'loss',
  BREAKEVEN = 'breakeven'
}

/**
 * Trade interface representing a single trade
 */
export interface Trade {
  id: string;
  date: string; // ISO string format
  outcome: TradeOutcome;
  profit: number;
  // Additional trade properties can be added as needed
}

/**
 * Weekly stats interface
 */
export interface WeeklyStats {
  weekStart: string;
  weekEnd: string;
  displayWeek: string;
  totalTrades: number;
  winCount: number;
  lossCount: number;
  breakevenCount: number;
  winRate: number;
  isBreakeven: boolean;
}

/**
 * Get the week range in string format
 * @param date A date within the week
 * @returns Object with weekStart, weekEnd and displayWeek
 */
export function getWeekRange(date: Date | string): { weekStart: string; weekEnd: string; displayWeek: string } {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  const start = startOfWeek(parsedDate, { weekStartsOn: 1 }); // Week starts on Monday
  const end = endOfWeek(parsedDate, { weekStartsOn: 1 }); // Week ends on Sunday
  
  return {
    weekStart: format(start, 'yyyy-MM-dd'),
    weekEnd: format(end, 'yyyy-MM-dd'),
    displayWeek: `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`
  };
}

/**
 * Group trades by week
 * @param trades Array of trades
 * @returns Object with week range as key and array of trades as value
 */
export function groupTradesByWeek(trades: Trade[]): Record<string, Trade[]> {
  const weeklyTrades: Record<string, Trade[]> = {};
  
  trades.forEach(trade => {
    const { weekStart, weekEnd } = getWeekRange(trade.date);
    const weekKey = `${weekStart}|${weekEnd}`;
    
    if (!weeklyTrades[weekKey]) {
      weeklyTrades[weekKey] = [];
    }
    
    weeklyTrades[weekKey].push(trade);
  });
  
  return weeklyTrades;
}

/**
 * Get weekly trades statistics
 * @param trades Array of trades
 * @returns Array of weekly stats
 */
export function getWeeklyTrades(trades: Trade[]): WeeklyStats[] {
  const groupedTrades = groupTradesByWeek(trades);
  
  return Object.entries(groupedTrades).map(([weekKey, weekTrades]) => {
    const [weekStart, weekEnd] = weekKey.split('|');
    const totalTrades = weekTrades.length;
    const winCount = weekTrades.filter(t => t.outcome === TradeOutcome.WIN).length;
    const lossCount = weekTrades.filter(t => t.outcome === TradeOutcome.LOSS).length;
    const breakevenCount = weekTrades.filter(t => t.outcome === TradeOutcome.BREAKEVEN).length;
    
    // Calculate win rate (wins / total trades * 100, rounded to 1 decimal)
    const winRate = totalTrades > 0 
      ? Math.round((winCount / totalTrades) * 1000) / 10
      : 0;
    
    // A week is considered breakeven if profit is close to zero (absolute profit less than threshold)
    const totalProfit = weekTrades.reduce((sum, trade) => sum + trade.profit, 0);
    const isBreakeven = Math.abs(totalProfit) < 0.5; // Threshold of 0.5 can be adjusted
    
    return {
      weekStart,
      weekEnd,
      displayWeek: `${format(parseISO(weekStart), 'MMM d')} - ${format(parseISO(weekEnd), 'MMM d, yyyy')}`,
      totalTrades,
      winCount,
      lossCount,
      breakevenCount,
      winRate,
      isBreakeven
    };
  }).sort((a, b) => a.weekStart.localeCompare(b.weekStart));
}

/**
 * Get weekly wins statistics
 * @param trades Array of trades
 * @returns Array of weekly win counts
 */
export function getWeeklyWins(trades: Trade[]): { weekDisplay: string, wins: number, total: number }[] {
  const weeklyStats = getWeeklyTrades(trades);
  
  return weeklyStats.map(week => ({
    weekDisplay: week.displayWeek,
    wins: week.winCount,
    total: week.totalTrades
  }));
}

/**
 * Filter trades for a specific time period
 * @param trades Array of trades
 * @param startDate Start date of the period
 * @param endDate End date of the period
 * @returns Filtered array of trades
 */
export function filterTradesByDateRange(
  trades: Trade[], 
  startDate: Date | string, 
  endDate: Date | string
): Trade[] {
  const parsedStartDate = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const parsedEndDate = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  
  return trades.filter(trade => {
    const tradeDate = parseISO(trade.date);
    return isWithinInterval(tradeDate, { start: parsedStartDate, end: parsedEndDate });
  });
}