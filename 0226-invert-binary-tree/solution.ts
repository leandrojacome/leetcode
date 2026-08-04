/**
 * 226. Invert Binary Tree
 * https://leetcode.com/problems/invert-binary-tree/
 *
 * DFS. O(n) time, O(h) space.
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

export function invertTree(root: TreeNode | null): TreeNode | null {
    if (root === null) return null;

    [root.left, root.right] = [root.right, root.left];
    invertTree(root.left);
    invertTree(root.right);

    return root;
}

/** Related question: is the tree a mirror of itself? (LeetCode 101) */
export function isSymmetric(root: TreeNode | null): boolean {
    function mirror(a: TreeNode | null, b: TreeNode | null): boolean {
        if (a === null && b === null) return true;
        if (a === null || b === null) return false;

        return a.val === b.val
            && mirror(a.left, b.right)
            && mirror(a.right, b.left);
    }

    return root === null || mirror(root.left, root.right);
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

/** Serialises level by level so tests can compare trees. */
export function toLevelArray(root: TreeNode | null): (number | null)[] {
    if (root === null) return [];

    const out: (number | null)[] = [];
    const queue: (TreeNode | null)[] = [root];

    while (queue.length > 0) {
        const node = queue.shift()!;

        if (node === null) {
            out.push(null);
            continue;
        }

        out.push(node.val);
        queue.push(node.left);
        queue.push(node.right);
    }

    while (out.length > 0 && out[out.length - 1] === null) out.pop();
    return out;
}
