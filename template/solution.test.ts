import { test } from "node:test";
import assert from "node:assert/strict";
import { solve } from "./solution.ts";

test("example from the statement", () => {
    assert.equal(solve(), undefined);
});
