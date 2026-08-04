# 53. Maximum Subarray

`Medium` · Kadane / dynamic programming · [LeetCode](https://leetcode.com/problems/maximum-subarray/)

Find the contiguous subarray with the largest sum and return that sum.

```
[-2, 1, -3, 4, -1, 2, 1, -5, 4]  ->  6      subarray [4, -1, 2, 1]
```

## Idea

At every position `i` ask one question:

> Does the best subarray **ending at `i`** extend the previous one, or start fresh at `i`?

The answer is mechanical. If the running sum is negative it can only hurt, so drop it and restart.
If it is positive it is worth keeping. That is the whole algorithm, and it is dynamic programming
stripped to its bones: solve `i` by reusing the answer for `i - 1`.

Two variables with distinct jobs:

- `current` — best sum that **ends exactly here**;
- `best` — best sum seen **anywhere** so far.

Mixing them up is the usual mistake.

## Complexity

Time `O(n)` · Space `O(1)`

## Pitfalls

- Initialising `best = 0`. For an all-negative array like `[-3, -1, -2]` the answer is `-1`, but `0`
  wins and the result is wrong. Seed both variables with `nums[0]`.
- Returning `current` instead of `best`: the winning subarray may have ended in the middle.

## Related

Maximum Product Subarray (152), which also has to carry the running minimum · Best Time to Buy and
Sell Stock (121)
