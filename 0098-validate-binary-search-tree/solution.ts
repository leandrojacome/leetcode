/**
 * 98. Validate Binary Search Tree
 * https://leetcode.com/problems/validate-binary-search-tree/
 *
 * DFS carrying the valid range inherited from the ancestors.
 * O(n) time, O(h) space.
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

export function isValidBST(root: TreeNode | null): boolean {
    function validate(node: TreeNode | null, min: number, max: number): boolean {
        if (node === null) return true;
        if (node.val <= min || node.val >= max) return false;

        return validate(node.left, min, node.val)
            && validate(node.right, node.val, max);
    }

    return validate(root, -Infinity, Infinity);
}

/** Alternative: the inorder traversal of a BST must be strictly increasing. */
export function isValidBSTInorder(root: TreeNode | null): boolean {
    let previous: number | null = null;
    let valid = true;

    function walk(node: TreeNode | null): void {
        if (node === null || !valid) return;

        walk(node.left);
        if (previous !== null && node.val <= previous) valid = false;
        previous = node.val;
        walk(node.right);
    }

    walk(root);
    return valid;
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
