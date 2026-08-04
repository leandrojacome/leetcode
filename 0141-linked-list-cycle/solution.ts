/**
 * 141. Linked List Cycle (Floyd's tortoise and hare)
 * https://leetcode.com/problems/linked-list-cycle/
 *
 * Fast and slow pointers. O(n) time, O(1) space.
 */
export class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

export function hasCycle(head: ListNode | null): boolean {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow!.next;
        fast = fast.next.next;
        if (slow === fast) return true; // compare references, never values
    }

    return false;
}

/** Same trick, different question: the middle node (LeetCode 876). */
export function middleNode(head: ListNode | null): ListNode | null {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow!.next;
        fast = fast.next.next;
    }

    return slow;
}

/** Builds a list and, when `pos >= 0`, links the tail back to that index. */
export function buildList(values: number[], pos = -1): ListNode | null {
    if (values.length === 0) return null;

    const nodes = values.map((value) => new ListNode(value));
    for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
    if (pos >= 0) nodes[nodes.length - 1].next = nodes[pos];

    return nodes[0];
}
