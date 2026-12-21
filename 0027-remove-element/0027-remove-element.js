/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function(nums, val) {
    let write = 0;

    for (let read = 0; read < nums.length; read++) {
        // Keep values that differ from val.
        if (nums[read] !== val) {
            nums[write] = nums[read];
            write++;
        }
    }

    // Return the number of values kept.
    return write;
};