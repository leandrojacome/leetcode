import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeSort, quickSort, sortArray } from "./solution.ts";

const cases: number[][] = [
    [5, 2, 3, 1],
    [5, 1, 1, 2, 0, 0],
    [],
    [1],
    [3, 3, 3],
    [9, 8, 7, 6, 5, 4, 3, 2, 1],
    [1, 2, 3, 4, 5],
    [-5, 3, -2, 0, 7, -9],
];

test("merge sort matches the built-in sort", () => {
    for (const input of cases) {
        const expected = [...input].sort((a, b) => a - b);
        assert.deepEqual(mergeSort([...input]), expected);
    }
});

test("quicksort matches the built-in sort", () => {
    for (const input of cases) {
        const expected = [...input].sort((a, b) => a - b);
        assert.deepEqual(quickSort([...input]), expected);
    }
});

test("large input", () => {
    const large = Array.from({ length: 2000 }, (_, i) => (i * 7919) % 1013);
    const expected = [...large].sort((a, b) => a - b);
    assert.deepEqual(mergeSort([...large]), expected);
    assert.deepEqual(quickSort([...large]), expected);
});

test("sortArray is the submitted entry point", () => {
    assert.deepEqual(sortArray([5, 2, 3, 1]), [1, 2, 3, 5]);
});
