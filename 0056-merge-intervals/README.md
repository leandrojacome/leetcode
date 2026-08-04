# 56. Merge Intervals

`Medium` · Sort then sweep · [LeetCode](https://leetcode.com/problems/merge-intervals/)

Merge all overlapping intervals.

```
[[1,3], [2,6], [8,10], [15,18]]  ->  [[1,6], [8,10], [15,18]]
```

## Idea

In arbitrary order any interval could overlap any other, which is `O(n^2)` to check.

Sort by start and a strong property appears:

> An interval can only overlap the **last interval already pushed to the result**.

Starts are non-decreasing, so if the current interval does not reach the end of the last one, it
cannot reach the end of anything before it either. One sweep, one neighbour to compare against.

With the list sorted, overlap is simply `start <= last.end`.

Whenever a problem mentions intervals, meetings or schedules — **sort first**.

## Complexity

Time `O(n log n)`, dominated by the sort · Space `O(n)`

## Pitfalls

- Writing `last[1] = end` instead of `Math.max(last[1], end)`. On `[[1,10], [2,3]]` that shrinks the
  interval to `[1,3]`. This is the classic bug here.
- Assuming the input arrives sorted — LeetCode deliberately shuffles it.
- Mutating the caller's array.
- Deciding whether touching intervals like `[1,4]` and `[4,5]` count as overlapping. Here they do.

## Related

Insert Interval (57) · Non-overlapping Intervals (435), which sorts by **end** · Meeting Rooms II (253)
