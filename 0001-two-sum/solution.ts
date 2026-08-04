/**
 * 1. Two Sum
 * https://leetcode.com/problems/two-sum/
 *
 * Hash map. O(n) time, O(n) space.
 */
export function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) return [seen.get(complement)!, i];
        seen.set(nums[i], i);
    }

    return [];
}
