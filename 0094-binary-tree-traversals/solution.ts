/**
 * Binary tree traversals - the foundation for every tree problem
 *  94. Inorder     https://leetcode.com/problems/binary-tree-inorder-traversal/
 * 144. Preorder    https://leetcode.com/problems/binary-tree-preorder-traversal/
 * 145. Postorder   https://leetcode.com/problems/binary-tree-postorder-traversal/
 * 102. Level order https://leetcode.com/problems/binary-tree-level-order-traversal/
 */
export class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

/** Node, left, right. Useful for copying or serialising a tree. */
export function preorder(node: TreeNode | null, out: number[] = []): number[] {
    if (node === null) return out;

    out.push(node.val);
    preorder(node.left, out);
    preorder(node.right, out);

    return out;
}

/** Left, node, right. On a BST this yields the values in ascending order. */
export function inorder(node: TreeNode | null, out: number[] = []): number[] {
    if (node === null) return out;

    inorder(node.left, out);
    out.push(node.val);
    inorder(node.right, out);

    return out;
}

/** Left, right, node. Useful for deleting or computing bottom-up. */
export function postorder(node: TreeNode | null, out: number[] = []): number[] {
    if (node === null) return out;

    postorder(node.left, out);
    postorder(node.right, out);
    out.push(node.val);

    return out;
}

/**
 * Breadth-first, level by level.
 * Swapping the whole queue avoids shift(), which is O(n) in JavaScript and
 * would turn this traversal into O(n^2).
 */
export function levelOrder(root: TreeNode | null): number[][] {
    if (root === null) return [];

    const levels: number[][] = [];
    let queue: TreeNode[] = [root];

    while (queue.length > 0) {
        const level: number[] = [];
        const next: TreeNode[] = [];

        for (const node of queue) {
            level.push(node.val);
            if (node.left) next.push(node.left);
            if (node.right) next.push(node.right);
        }

        levels.push(level);
        queue = next;
    }

    return levels;
}

/** Builds a tree from the level-order array LeetCode uses in its examples. */
export function buildTree(values: (number | null)[]): TreeNode | null {
    if (values.length === 0 || values[0] === null) return null;

    const root = new TreeNode(values[0]);
    const queue: TreeNode[] = [root];
    let i = 1;

    while (i < values.length) {
        const node = queue.shift()!;

        if (i < values.length && values[i] !== null) {
            node.left = new TreeNode(values[i] as number);
            queue.push(node.left);
        }
        i++;

        if (i < values.length && values[i] !== null) {
            node.right = new TreeNode(values[i] as number);
            queue.push(node.right);
        }
        i++;
    }

    return root;
}
