/**
 * 56. Merge Intervals
 * https://leetcode.com/problems/merge-intervals/
 *
 * Sort, then sweep. O(n log n) time, O(n) space.
 */
export function merge(intervals: number[][]): number[][] {
    if (intervals.length === 0) return [];

    const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
    const merged: number[][] = [[...sorted[0]]];

    for (let i = 1; i < sorted.length; i++) {
        const [start, end] = sorted[i];
        const last = merged[merged.length - 1];

        // Math.max matters: the current interval may be fully contained in `last`.
        if (start <= last[1]) last[1] = Math.max(last[1], end);
        else merged.push([start, end]);
    }

    return merged;
}
