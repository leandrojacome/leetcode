/**
 * 283. Move Zeroes
 * https://leetcode.com/problems/move-zeroes/
 *
 * Read/write pointers. O(n) time, O(1) space, in-place.
 */
export function moveZeroes(nums: number[]): void {
    let insertAt = 0;

    for (const num of nums) {
        if (num !== 0) nums[insertAt++] = num;
    }

    while (insertAt < nums.length) nums[insertAt++] = 0;
}
