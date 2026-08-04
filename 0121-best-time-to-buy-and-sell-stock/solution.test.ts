import { test } from "node:test";
import assert from "node:assert/strict";
import { maxProfit } from "./solution.ts";

test("examples from the statement", () => {
    assert.equal(maxProfit([7, 1, 5, 3, 6, 4]), 5);
    assert.equal(maxProfit([7, 6, 4, 3, 1]), 0);
});

test("peak before the low means no trade", () => {
    assert.equal(maxProfit([9, 1]), 0);
});

test("single day", () => {
    assert.equal(maxProfit([5]), 0);
});

test("monotonically increasing", () => {
    assert.equal(maxProfit([1, 2, 3, 4, 5]), 4);
});
