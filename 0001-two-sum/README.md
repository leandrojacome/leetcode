# 1. Two Sum

`Easy` · Hash map · [LeetCode](https://leetcode.com/problems/two-sum/)

Return the indices of the two numbers that add up to `target`. Exactly one answer exists and the same
element cannot be used twice.

```
nums = [2, 7, 11, 15], target = 9  ->  [0, 1]
```

## Idea

The brute force checks every pair: `O(n^2)`.

The key observation is that for each number `x` you already know which partner you need: `target - x`.
So instead of scanning the array again to find it, keep every number you have already seen in a map.
Lookups are `O(1)`.

This is the most common trade in algorithms: **spend `O(n)` memory to cut `O(n^2)` down to `O(n)`**.

## Approach

1. Map of `value -> index`.
2. For each `nums[i]`, compute `complement = target - nums[i]`.
3. If the complement is already in the map, return both indices.
4. Otherwise store `nums[i] -> i` and move on.

Checking before inserting is what enforces the "no reuse" rule.

## Complexity

Time `O(n)` · Space `O(n)`

## Pitfalls

- Inserting before checking. With `[3, 3]` and `target = 6` the element becomes its own complement and
  you return `[0, 0]`.
- The problem asks for indices, not values.

## Related

Two Sum II (167) with two pointers · 3Sum (15) · Contains Duplicate (217)
