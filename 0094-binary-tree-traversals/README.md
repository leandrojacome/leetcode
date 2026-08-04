# Binary Tree Traversals (94 / 144 / 145 / 102)

`Easy` · DFS and BFS · LeetCode [94](https://leetcode.com/problems/binary-tree-inorder-traversal/) ·
[144](https://leetcode.com/problems/binary-tree-preorder-traversal/) ·
[145](https://leetcode.com/problems/binary-tree-postorder-traversal/) ·
[102](https://leetcode.com/problems/binary-tree-level-order-traversal/)

The foundation. Almost every tree problem is a traversal with extra logic in the middle.

## Vocabulary

- **Binary tree** — each node has at most two children.
- **BST** — additionally, everything on the left is smaller and everything on the right is larger.
- **Height** — edges from a node down to its deepest leaf.
- **Leaf** — a node with no children.

## The skeleton behind almost every tree problem

```ts
function solve(node: TreeNode | null): T {
    if (node === null) return /* neutral value: 0, true, null... */;  // base case

    const left = solve(node.left);
    const right = solve(node.right);

    return /* combine left, right and node.val */;
}
```

Fill those three holes and the problem is solved. **Trust the recursion**: assume the child call
already returns the right answer and only worry about combining.

## Depth-first: three orders

The only difference is *when* the node is processed relative to its children.

| Order | Sequence | Used for |
|---|---|---|
| Preorder | node, left, right | copying or serialising |
| Inorder | left, node, right | **on a BST, produces sorted output** |
| Postorder | left, right, node | deleting, computing bottom-up |

For the tree

```
    3
   / \
  9  20
    /  \
   15   7
```

preorder is `[3, 9, 20, 15, 7]`, inorder is `[9, 3, 15, 20, 7]`, postorder is `[9, 15, 7, 20, 3]`.

> Remember this one fact: **inorder on a BST is ascending**. It alone solves several problems —
> validating a BST, kth smallest element, flattening to a sorted list.

## Breadth-first

Visits level by level using a queue: `[[3], [9, 20], [15, 7]]`.

Reach for BFS when the statement mentions **levels**, **minimum depth** or **shortest path**.

## Complexity

Time `O(n)` · DFS space `O(h)` for the call stack · BFS space `O(w)` for the widest level

## Pitfalls

- Calling `queue.shift()` inside the BFS loop. In JavaScript that reindexes the whole array, making
  the traversal `O(n^2)`. Build the next queue and swap the reference instead.
- Forgetting the `null` base case.

## Related

Zigzag Level Order (103) · Right Side View (199) · Serialize and Deserialize (297) · the iterative
DFS variants with an explicit stack
