# 226. Invert Binary Tree

`Easy` · DFS · [LeetCode](https://leetcode.com/problems/invert-binary-tree/)

Mirror the tree: every left child becomes a right child, recursively.

```
    4              4
   / \            / \
  2   7    ->    7   2
 / \ / \        / \ / \
1  3 6  9      9  6 3  1
```

## Idea

Straight out of the recursion skeleton:

> Inverting a tree is swapping my two children and then inverting each of them.

No need to picture the whole tree. Think about **one** node. If the recursion handles the children
correctly, all that is left for you is the swap.

## Complexity

Time `O(n)` · Space `O(h)`

## Pitfalls

- Swapping the children and then recursing on pointers captured *before* the swap: you invert twice
  and nothing changes.
- Forgetting to return `root`.

## Related: Symmetric Tree (101)

"Is the tree a mirror of itself?" is **not** solved by inverting and comparing — that mutates the
tree and does twice the work. Use two pointers descending in mirror:

```ts
mirror(a.left, b.right) && mirror(a.right, b.left)
```

Note the crossover: left of one against right of the other. Implemented in `solution.ts`.

## Related

Same Tree (100) · Subtree of Another Tree (572)
