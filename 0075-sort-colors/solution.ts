/**
 * 75. Sort Colors (Dutch national flag)
 * https://leetcode.com/problems/sort-colors/
 *
 * Three pointers, one pass. O(n) time, O(1) space.
 */
export function sortColors(nums: number[]): void {
    let low = 0;
    let current = 0;
    let high = nums.length - 1;

    while (current <= high) {
        if (nums[current] === 0) {
            [nums[low], nums[current]] = [nums[current], nums[low]];
            low++;
            current++;
        } else if (nums[current] === 2) {
            [nums[current], nums[high]] = [nums[high], nums[current]];
            high--; // do not advance: the incoming value is still unknown
        } else {
            current++;
        }
    }
}
