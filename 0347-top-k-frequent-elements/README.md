# 347. Top K Frequent Elements

`Medium` · Bucket sort · [LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

Return the `k` most frequent elements, in any order.

```
nums = [1,1,1,2,2,3], k = 2  ->  [1, 2]
```

## Idea

Counting frequencies with a map is the obvious first step, `O(n)`.

The interesting decision is how to pick the `k` largest counts:

| approach | time |
|---|---|
| sort by frequency | `O(n log n)` |
| heap of size k | `O(n log k)` |
| **bucket sort** | **`O(n)`** |

Bucket sort wins because a frequency is always between `1` and `n` — a small, known range. Build an
array where `buckets[f]` holds every element seen `f` times, then walk it from the back. You are
sorting by indexing instead of comparing.

## Complexity

Time `O(n)` · Space `O(n)`

## Pitfalls

- `Array(n).fill([])` creates `n` references to the **same** array, so every `push` hits all buckets.
  Use `Array.from({ length: n }, () => [])`. Silent and classic.
- Starting the scan at `f = 0`; frequency zero does not exist.

## Shorter alternative

```ts
[...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(([num]) => num);
```

`O(n log n)` and perfectly acceptable. In an interview, write it and then say buckets get you to
`O(n)` — knowing the trade-off is worth more than the line of code.

## Related

Kth Largest Element (215) via quickselect · Top K Frequent Words (692) · Sort Characters By
Frequency (451)
