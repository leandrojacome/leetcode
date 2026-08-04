# 236 / 235. Lowest Common Ancestor

`Medium` · Postorder DFS · LeetCode
[236](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) ·
[235](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)

Find the deepest node that is an ancestor of both `p` and `q`.

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4

LCA(5, 1) = 3
LCA(5, 4) = 5   a node can be the ancestor of the other
LCA(7, 4) = 2
```

## Idea

The recursion asks every subtree: **"do you contain `p` or `q`?"**

| Situation | Meaning | Return |
|---|---|---|
| I am `p` or `q` | found a target | myself |
| **both** sides came back non-null | `p` is on one side, `q` on the other | **I am the LCA** |
| only **one** side came back non-null | both targets are down there, or I only found one | that result |

The middle row is the heart of it: there is exactly one node in the tree where the two targets
separate, and that split point *is* the lowest common ancestor.

The first row covers the ancestor case. If I am `p`, I return myself, the other side returns `null`,
and I propagate upwards — which is correct.

## Complexity

General tree: time `O(n)`, space `O(h)`

## On a BST you can do much better

The ordering tells you which way to walk, so there is no need to explore:

- both values smaller than the current node → go left;
- both larger → go right;
- otherwise (they split, or one *is* the current node) → this is the answer.

Time `O(h)`, which is `O(log n)` when balanced, and space `O(1)`.

## Pitfalls

- Comparing by value in a general tree instead of by reference.
- Forgetting that **one node can be the ancestor of the other** — many solutions only handle targets
  in sibling subtrees.
- In the BST version, using `>=` / `<=`, which walks past the answer when a target is the node itself.

## Related

Distance between two nodes, via `dist(root,p) + dist(root,q) - 2*dist(root,lca)` · Binary Tree
Maximum Path Sum (124), same "combine both sides" shape
