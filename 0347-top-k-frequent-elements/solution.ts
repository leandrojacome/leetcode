/**
 * 347. Top K Frequent Elements
 * https://leetcode.com/problems/top-k-frequent-elements/
 *
 * Frequency map plus bucket sort. O(n) time, O(n) space.
 */
export function topKFrequent(nums: number[], k: number): number[] {
    const counts = new Map<number, number>();
    for (const num of nums) counts.set(num, (counts.get(num) ?? 0) + 1);

    // buckets[f] holds every number seen exactly f times.
    // Array(n).fill([]) would share ONE array across all slots.
    const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, count] of counts) buckets[count].push(num);

    const result: number[] = [];
    for (let f = buckets.length - 1; f >= 1 && result.length < k; f--) {
        for (const num of buckets[f]) {
            result.push(num);
            if (result.length === k) break;
        }
    }

    return result;
}
