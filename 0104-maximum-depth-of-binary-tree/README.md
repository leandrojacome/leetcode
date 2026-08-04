# 104. Maximum Depth of Binary Tree

`Easy` · DFS · [LeetCode](https://leetcode.com/problems/maximum-depth-of-binary-tree/)

Number of nodes along the longest path from the root down to a leaf.

```
    3
   / \
  9  20        ->  3
    /  \
   15   7
```

## Idea

The recursion reads almost like prose:

> The height of a tree is 1 (me) plus the height of my taller child.

And the base case comes for free: an empty tree has height `0`.

You never reason about the whole tree — only about one node and its two children. The recursion
handles the rest.

## Complexity

Time `O(n)` · Space `O(h)` — `O(log n)` when balanced, `O(n)` in the worst case

## The pitfall: minDepth is not maxDepth with `Math.min`

```
  2
   \
    3
     \
      4
```

Swapping `max` for `min`, the root computes `1 + min(0, 2) = 1` — but `2` is **not a leaf**, so the
path has not finished. The correct answer is `3`.

The rule: a `null` child is not a valid path down to a leaf and must be excluded from the `min`.
That is why `minDepth` needs the two extra guards in `solution.ts`.

## Related

Minimum Depth (111) · Balanced Binary Tree (110), which returns height and a balance flag in one
pass · Diameter of Binary Tree (543)
