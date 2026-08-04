/**
 * 121. Best Time to Buy and Sell Stock
 * https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 *
 * Single pass carrying the best value seen so far. O(n) time, O(1) space.
 */
export function maxProfit(prices: number[]): number {
    let minPrice = Infinity;
    let bestProfit = 0;

    for (const price of prices) {
        if (price < minPrice) minPrice = price;
        else bestProfit = Math.max(bestProfit, price - minPrice);
    }

    return bestProfit;
}
