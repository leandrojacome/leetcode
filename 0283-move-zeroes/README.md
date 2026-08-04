# 283. Move Zeroes

`Easy` · Two pointers · [LeetCode](https://leetcode.com/problems/move-zeroes/)

Move every `0` to the end **in-place**, keeping the relative order of the other elements.

```
[0, 1, 0, 3, 12]  ->  [1, 3, 12, 0, 0]
```

## Idea

The two pointers have **different roles** here — this is not the "one at each end" variant:

- the loop variable reads every element;
- `insertAt` marks the next slot where a non-zero belongs.

Every time the reader finds a non-zero it is written at `insertAt`, which then advances. Since
`insertAt` never overtakes the reader, nothing is overwritten before being read. Whatever is left
after the loop is stale data, so it gets zeroed.

## Complexity

Time `O(n)` · Space `O(1)`

## Pitfalls

- Rebuilding the array with `filter` breaks the in-place requirement.
- Swapping instead of copying also works but performs useless writes when there are no zeros.

## Related

Same skeleton: Remove Element (27) · Remove Duplicates from Sorted Array (26) · Sort Colors (75)
