import { test } from "node:test";
import assert from "node:assert/strict";
import { hasCycle, middleNode, buildList } from "./solution.ts";

test("list with a cycle", () => {
    assert.equal(hasCycle(buildList([3, 2, 0, -4], 1)), true);
    assert.equal(hasCycle(buildList([1, 2], 0)), true);
});

test("list without a cycle", () => {
    assert.equal(hasCycle(buildList([3, 2, 0, -4])), false);
    assert.equal(hasCycle(buildList([1])), false);
    assert.equal(hasCycle(null), false);
});

test("repeated values are not a cycle", () => {
    assert.equal(hasCycle(buildList([1, 1, 1, 1])), false);
});

test("middle node", () => {
    assert.equal(middleNode(buildList([1, 2, 3, 4, 5]))?.val, 3);
    assert.equal(middleNode(buildList([1, 2, 3, 4]))?.val, 3);
});
