/**
 * 3. Longest Substring Without Repeating Characters
 * https://leetcode.com/problems/longest-substring-without-repeating-characters/
 *
 * Sliding window. O(n) time, O(min(n, alphabet)) space.
 */
export function lengthOfLongestSubstring(s: string): number {
    const lastSeen = new Map<string, number>();
    let start = 0;
    let longest = 0;

    for (let end = 0; end < s.length; end++) {
        const previous = lastSeen.get(s[end]);

        // Only shrink when the repeat is inside the current window.
        if (previous !== undefined && previous >= start) start = previous + 1;

        lastSeen.set(s[end], end);
        longest = Math.max(longest, end - start + 1);
    }

    return longest;
}
