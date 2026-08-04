# 121. Best Time to Buy and Sell Stock

`Easy` · Single pass · [LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

Buy on one day and sell on a **later** day. Return the maximum profit, or `0` if there is none.

```
[7, 1, 5, 3, 6, 4]  ->  5      buy at 1, sell at 6
```

## Idea

To sell on day `i` for the largest profit you want to have bought at the **lowest price seen before
`i`**. That minimum can be maintained in a single pass with one variable.

The pattern generalises: **carry the best value seen so far while you scan**.

## Approach

Track `minPrice` and `bestProfit`. For each price, either it becomes the new minimum, or it is a
selling opportunity worth `price - minPrice`.

## Complexity

Time `O(n)` · Space `O(1)`

## Pitfalls

- This is not "max minus min". If the maximum appears *before* the minimum, that trade does not exist.
  Order in time is what makes the problem non-trivial.
- The floor is `0`: doing nothing is a valid outcome.

## Related

Best Time to Buy and Sell Stock II (122) · this problem is Kadane over the array of daily deltas
