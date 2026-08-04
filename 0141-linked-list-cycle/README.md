# 141. Linked List Cycle

`Easy` · Fast and slow pointers · [LeetCode](https://leetcode.com/problems/linked-list-cycle/)

Does the list loop back on itself?

## Idea

A `Set` of visited nodes works, at `O(n)` memory. Floyd's trick gets it down to `O(1)`.

Picture two runners on a track, one moving 1 step per tick and the other 2:

- **circular track** — the fast runner laps and catches the slow one. Each tick the gap between them
  shrinks by exactly 1, so it must eventually hit zero;
- **track with an end** — the fast runner reaches `null` and you are done.

That shrinking gap is also the proof that the fast pointer cannot jump *over* the slow one.

## Complexity

Time `O(n)` · Space `O(1)`

## Pitfalls

- Comparing `slow.val === fast.val`. Values repeat in perfectly acyclic lists. Compare **node
  references**.
- Forgetting to guard `fast.next` before `fast.next.next`, which crashes on even-length lists.

## Related

Middle of the Linked List (876), implemented here · Linked List Cycle II (142) to find where the
cycle starts · Remove Nth Node From End (19)
