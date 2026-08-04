# 75. Sort Colors

`Medium` · Dutch national flag · [LeetCode](https://leetcode.com/problems/sort-colors/)

Array of `0`, `1` and `2` only. Sort it in-place, without a sort function, in a single pass.

```
[2, 0, 2, 1, 1, 0]  ->  [0, 0, 1, 1, 2, 2]
```

## Idea

Only three distinct values exist, so you can maintain three regions while scanning once:

```
[ 0 0 0 | 1 1 1 | ? ? ? ? ? | 2 2 2 ]
          ^       ^           ^
         low   current      high
```

Everything before `low` is a `0`, everything from `low` to `current - 1` is a `1`, everything after
`high` is a `2`, and the unknown middle shrinks every step.

| value at `current` | action |
|---|---|
| `0` | swap with `low`, advance **both** |
| `1` | already in place, advance `current` |
| `2` | swap with `high`, decrement `high`, **do not advance `current`** |

## Why `2` does not advance `current`

The value swapped in from `high` has **never been inspected** — it could be a `0`. For the `0` case
the incoming value comes from `low`, which by the invariant can only be a `1`, already in position.

That asymmetry is the only subtlety in this algorithm, and it is exactly what an interviewer is
checking.

## Complexity

Time `O(n)`, one pass · Space `O(1)`

## Pitfalls

- Advancing `current` on the `2` branch, which skips an unchecked element.
- Writing `while (current < high)`: the last element never gets inspected.

## Related

Sort Array By Parity (905) · the `partition` step of quicksort is the general version
