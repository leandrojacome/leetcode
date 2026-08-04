/**
 * 53. Maximum Subarray (Kadane)
 * https://leetcode.com/problems/maximum-subarray/
 *
 * Dynamic programming in its simplest form. O(n) time, O(1) space.
 */
export function maxSubArray(nums: number[]): number {
    let best = nums[0];    // best sum anywhere in the array
    let current = nums[0]; // best sum of a subarray ending at the current index

    for (let i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);
        best = Math.max(best, current);
    }

    return best;
}
