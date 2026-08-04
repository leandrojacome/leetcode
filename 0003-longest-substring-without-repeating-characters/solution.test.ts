import { test } from "node:test";
import assert from "node:assert/strict";
import { lengthOfLongestSubstring } from "./solution.ts";

test("examples from the statement", () => {
    assert.equal(lengthOfLongestSubstring("abcabcbb"), 3);
    assert.equal(lengthOfLongestSubstring("bbbbb"), 1);
    assert.equal(lengthOfLongestSubstring("pwwkew"), 3);
});

test("empty string", () => {
    assert.equal(lengthOfLongestSubstring(""), 0);
});

test("abba - the window must never move backwards", () => {
    assert.equal(lengthOfLongestSubstring("abba"), 2);
});

test("all distinct", () => {
    assert.equal(lengthOfLongestSubstring("abcdef"), 6);
});

test("spaces and symbols count as characters", () => {
    assert.equal(lengthOfLongestSubstring("a b!a"), 4);
});
