/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    const result = new Array(nums.length);
    let left = 0;
    let right = nums.length-1;
    let write = nums.length-1;

    while (left <= right) {
        const leftSquare = nums[left]**2;
        const rightSquare = nums[right]**2;

        if (leftSquare > rightSquare) {
            result[write] = leftSquare;
            left++;
        } else {
            result[write] = rightSquare;
            right--;
        }
        write--;
    }
    return result;
};