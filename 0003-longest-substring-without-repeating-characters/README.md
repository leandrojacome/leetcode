# 3. Longest Substring Without Repeating Characters

`Medium` · Sliding window · [LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

Length of the longest substring with no repeated characters.

```
"abcabcbb" -> 3   ("abc")
"pwwkew"   -> 3   ("wke", not "pwke" — it must be contiguous)
```

## Idea

Slide a window `[start, end]` over the string:

- move `end` right to **grow** the window;
- when the window breaks the rule, move `start` right to **shrink** it until the rule holds again;
- the answer is the largest size the window ever reached.

Two pointers, still `O(n)`: each index enters the window once and leaves at most once.

The optimisation is to not move `start` one step at a time. Store the **last position** of every
character and jump `start` straight past it.

## Complexity

Time `O(n)` · Space `O(min(n, alphabet))`

## Pitfalls

- Dropping the `previous >= start` check. In `"abba"`, when `end` reaches the last `a`, the map still
  remembers index `0` while `start` is already `2`. Without the check you would set `start = 1`,
  dragging the window **backwards** and counting a repeated `b`. A window pointer never moves back.
- Confusing substring (contiguous) with subsequence (may skip characters).

## Related

Longest Repeating Character Replacement (424) · Max Consecutive Ones III (1004) · Minimum Window
Substring (76)
