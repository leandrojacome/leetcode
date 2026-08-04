# 206. Reverse Linked List

`Easy` · Pointer rewiring · [LeetCode](https://leetcode.com/problems/reverse-linked-list/)

```
1 -> 2 -> 3 -> 4 -> 5 -> null
becomes
5 -> 4 -> 3 -> 2 -> 1 -> null
```

A linked list stores a value and a pointer to the next node. Unlike an array there is no index: you
can only walk forward, one node at a time.

## Idea

Every arrow has to be flipped. The catch: the moment you run `current.next = previous` you **lose the
rest of the list** — there is no back pointer to recover it.

So the order is sacred: **save the next node before touching anything**.

```
null    1  ->  2  ->  3 -> ...
 ^      ^      ^
prev  current next
```

All three move one step right per iteration. When `current` reaches `null`, `previous` sits on the
last node, which is the new head.

Worth drawing on paper once.

## Complexity

Iterative: time `O(n)`, space `O(1)` · Recursive: time `O(n)`, space `O(n)`

## Pitfalls

- Cutting `current.next` before saving `next`.
- Returning `head` at the end. After the reversal `head` is the **last** node; the answer is `previous`.
- In the recursive version, forgetting `head.next = null` leaves a cycle between the first two nodes.

## Related

Reverse Linked List II (92) · Palindrome Linked List (234) · Reverse Nodes in k-Group (25)
