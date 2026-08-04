# LeetCode

Solutions to LeetCode problems in TypeScript. Every problem lives in its own folder with a
commented solution, a test suite and a write-up explaining the reasoning behind it — not just the
code, but *why* it works.

## Running the tests

No dependencies to install. Node runs TypeScript natively.

```bash
npm test
```

A single problem:

```bash
node --test 0001-two-sum/solution.test.ts
```

Requires Node 22.6 or newer.

## Solved

### Arrays and lists

| # | Problem | Difficulty | Pattern | Time |
|---|---|---|---|---|
| 1 | [Two Sum](0001-two-sum/) | Easy | Hash map | `O(n)` |
| 3 | [Longest Substring Without Repeating Characters](0003-longest-substring-without-repeating-characters/) | Medium | Sliding window | `O(n)` |
| 53 | [Maximum Subarray](0053-maximum-subarray/) | Medium | Kadane | `O(n)` |
| 121 | [Best Time to Buy and Sell Stock](0121-best-time-to-buy-and-sell-stock/) | Easy | Single pass | `O(n)` |
| 141 | [Linked List Cycle](0141-linked-list-cycle/) | Easy | Fast and slow pointers | `O(n)` |
| 206 | [Reverse Linked List](0206-reverse-linked-list/) | Easy | Pointer rewiring | `O(n)` |
| 283 | [Move Zeroes](0283-move-zeroes/) | Easy | Two pointers | `O(n)` |

### Sorting

| # | Problem | Difficulty | Pattern | Time |
|---|---|---|---|---|
| 56 | [Merge Intervals](0056-merge-intervals/) | Medium | Sort then sweep | `O(n log n)` |
| 75 | [Sort Colors](0075-sort-colors/) | Medium | Dutch national flag | `O(n)` |
| 347 | [Top K Frequent Elements](0347-top-k-frequent-elements/) | Medium | Bucket sort | `O(n)` |
| 912 | [Sort an Array](0912-sort-an-array/) | Medium | Merge sort, quicksort | `O(n log n)` |

### Binary trees

| # | Problem | Difficulty | Pattern | Time |
|---|---|---|---|---|
| 94 | [Traversals: in/pre/post-order and BFS](0094-binary-tree-traversals/) | Easy | DFS, BFS | `O(n)` |
| 98 | [Validate Binary Search Tree](0098-validate-binary-search-tree/) | Medium | DFS with inherited range | `O(n)` |
| 104 | [Maximum Depth of Binary Tree](0104-maximum-depth-of-binary-tree/) | Easy | DFS | `O(n)` |
| 226 | [Invert Binary Tree](0226-invert-binary-tree/) | Easy | DFS | `O(n)` |
| 236 | [Lowest Common Ancestor](0236-lowest-common-ancestor/) | Medium | Postorder DFS | `O(n)` |

## Layout

Folders are named `NNNN-problem-slug`, using the LeetCode number zero-padded, so `ls` comes out in
numeric order. Each one holds three files:

```
NNNN-slug/
├── README.md         idea, approach, complexity, pitfalls
├── solution.ts       commented solution, function exported
└── solution.test.ts  statement examples plus edge cases
```

Functions are exported so the tests can import them. Drop the `export` keyword when pasting into
LeetCode, where the function has to be global.

Helper structures such as `ListNode`, `TreeNode` and `buildTree` are redefined per folder on
purpose, so every `solution.ts` stands alone and can be read in isolation.

## Adding a problem

```bash
cp -r template 0999-problem-slug
```

Fill in the three files and add a row to the table above.

## Recurring patterns

| Pattern | Signals in the statement | Examples |
|---|---|---|
| Hash map / set | pair summing to X, duplicates, frequency counts | 1, 3, 347 |
| Two pointers | sorted array, in-place, remove or move elements | 283, 75 |
| Sliding window | contiguous subarray or substring with property X | 3 |
| Fast and slow pointers | linked list, cycle detection, middle node | 141 |
| Sort then sweep | intervals, grouping, kth element | 56, 912 |
| DFS / BFS | any tree or graph | 94, 98, 104, 226, 236 |

## Next up

Binary search (704, 33, 153) · stack (20, 155, 739) · graphs (200, 133) · dynamic programming
(70, 322, 300) · heaps (215, 23)
