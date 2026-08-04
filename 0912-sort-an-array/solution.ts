/**
 * 912. Sort an Array
 * https://leetcode.com/problems/sort-an-array/
 *
 * The built-in sort is off limits, so this is the classic
 * "implement merge sort or quicksort" exercise.
 */

/** Merge sort: O(n log n) always, stable, O(n) space. */
export function mergeSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr;

    const middle = Math.floor(arr.length / 2);
    return merge(mergeSort(arr.slice(0, middle)), mergeSort(arr.slice(middle)));
}

/** Combines two already sorted arrays into one. */
function merge(a: number[], b: number[]): number[] {
    const result: number[] = [];
    let i = 0;
    let j = 0;

    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) result.push(a[i++]); // <= keeps the sort stable
        else result.push(b[j++]);
    }

    while (i < a.length) result.push(a[i++]);
    while (j < b.length) result.push(b[j++]);

    return result;
}

/** Quicksort: O(n log n) average, in-place, O(log n) stack. */
export function quickSort(arr: number[], low = 0, high = arr.length - 1): number[] {
    if (low < high) {
        const pivot = partition(arr, low, high); // arr[pivot] is now final
        quickSort(arr, low, pivot - 1);
        quickSort(arr, pivot + 1, high);
    }

    return arr;
}

/** Lomuto partition: smaller values left of the pivot, larger ones right. */
function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high];
    let boundary = low - 1;

    for (let i = low; i < high; i++) {
        if (arr[i] <= pivot) {
            boundary++;
            [arr[boundary], arr[i]] = [arr[i], arr[boundary]];
        }
    }

    [arr[boundary + 1], arr[high]] = [arr[high], arr[boundary + 1]];
    return boundary + 1;
}

export function sortArray(nums: number[]): number[] {
    return mergeSort(nums);
}
