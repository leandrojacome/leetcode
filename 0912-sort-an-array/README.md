# 912. Sort an Array

`Medium` · Divide and conquer · [LeetCode](https://leetcode.com/problems/sort-an-array/)

Sort without the language's sort function. Both classic algorithms are implemented here.

## Merge sort

Split in half recursively until every piece has one element — a single element is already sorted, so
the base case is free. Then **merge** pairs of sorted arrays, which is easy and linear: compare the
fronts and take the smaller.

```
        [5, 2, 4, 1]
       /            \
   [5, 2]          [4, 1]      split
   /    \          /    \
 [5]    [2]      [4]    [1]    base case
   \    /          \    /
   [2, 5]          [1, 4]      merge
       \            /
        [1, 2, 4, 5]
```

`O(n log n)` because there are `log n` levels and each level merges `n` elements.

## Quicksort

Pick a **pivot** and rearrange so everything smaller sits left and everything larger sits right. At
that instant the pivot is in its **final position**. Recurse on both sides.

The conceptual contrast is neat:

- merge sort splits naively (always in half) and **merges cleverly**;
- quicksort **splits cleverly** (partition) and merges for free.

## Comparison

| | Merge sort | Quicksort |
|---|---|---|
| Average | `O(n log n)` | `O(n log n)` |
| Worst case | `O(n log n)` | `O(n^2)` |
| Space | `O(n)` | `O(log n)` |
| Stable | yes | no |
| In practice | huge or external data, when stability matters | faster on average, better cache locality |

Quicksort degrades when the pivot keeps landing at an extreme — for example an already sorted array
with the last element as pivot, giving partitions of size `n-1` and `0`. Fix it with a random pivot
or median-of-three.

## Pitfalls

- `arr.sort()` without a comparator sorts **as strings**: `[10, 9, 1].sort()` gives `["1","10","9"]`.
- In quicksort, dropping the `-1` / `+1` around the pivot includes it again and recursion never ends.
- In merge, forgetting to append the leftover tail silently drops elements.

## Related

Sort Colors (75) sorts three values in `O(n)` · Kth Largest Element (215) reuses `partition` for
quickselect · Merge k Sorted Lists (23)
