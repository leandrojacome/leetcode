/**
 * 206. Reverse Linked List
 * https://leetcode.com/problems/reverse-linked-list/
 *
 * Pointer rewiring. O(n) time, O(1) space.
 */
export class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

export function reverseList(head: ListNode | null): ListNode | null {
    let previous: ListNode | null = null;
    let current: ListNode | null = head;

    while (current !== null) {
        const next: ListNode | null = current.next; // save the rest before cutting
        current.next = previous;
        previous = current;
        current = next;
    }

    return previous;
}

/** Recursive variant, the usual follow-up question. O(n) space for the call stack. */
export function reverseListRecursive(head: ListNode | null): ListNode | null {
    if (head === null || head.next === null) return head;

    const newHead = reverseListRecursive(head.next);
    head.next.next = head;
    head.next = null;

    return newHead;
}

export function fromArray(values: number[]): ListNode | null {
    let head: ListNode | null = null;
    for (let i = values.length - 1; i >= 0; i--) head = new ListNode(values[i], head);
    return head;
}

export function toArray(head: ListNode | null): number[] {
    const out: number[] = [];
    for (let node = head; node !== null; node = node.next) out.push(node.val);
    return out;
}
