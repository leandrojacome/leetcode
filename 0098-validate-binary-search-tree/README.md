# 98. Validate Binary Search Tree

`Medium` · DFS with an inherited range · [LeetCode](https://leetcode.com/problems/validate-binary-search-tree/)

The most famous trap in tree problems. Almost everyone gets it wrong on the first try.

## The trap

The obvious solution — check `node.left.val < node.val < node.right.val` at every node — is **wrong**.

```
      5
     / \
    1   7
       / \
      4   8
```

Locally everything looks fine: `4 < 7` and `4` is the left child of `7`. But `4` lives in the
**right subtree of 5**, and `4 < 5`. Not a BST.

> The property is about the **entire subtree**, not the parent-child pair.

## Idea

Every node carries a valid range `(min, max)` inherited from **all** of its ancestors:

- the root accepts anything: `(-Infinity, +Infinity)`;
- going **left**, the node's value becomes the new **maximum**;
- going **right**, it becomes the new **minimum**.

In the example, walking `5 -> 7 -> 4` gives `4` the range `(5, 7)`. Since `4 <= 5`, it fails. The
range remembers the grandparent, which is exactly what a local check cannot do.

## Alternative: use inorder

Inorder on a BST is strictly increasing, so walk the tree keeping the previous value and check each
new one is larger. Both versions are in `solution.ts` — mentioning both in an interview shows you
actually understand the structure.

## Complexity

Time `O(n)` · Space `O(h)`

## Pitfalls

- The local parent-child check above.
- Using `<` instead of `<=`: LeetCode treats **duplicates as invalid**.
- Seeding with `Number.MIN_SAFE_INTEGER` instead of `-Infinity`, which breaks when the tree actually
  contains those values.
- In the inorder version, initialising `previous` to `0` — the tree may hold negative values, so it
  has to be `null`.

## Related

Kth Smallest Element in a BST (230) · Recover Binary Search Tree (99) · Convert Sorted Array to
BST (108)
