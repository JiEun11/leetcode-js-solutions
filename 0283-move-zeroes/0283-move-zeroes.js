var moveZeroes = function (nums) {
    let write = 0;

    for (let read = 0; read < nums.length; read++) {
        // keep nonzero values.
        if (nums[read] !== 0) {
            // 1. Copy the current nonzero value to nums[write]
            nums[write] = nums[read];
            // 2. Move write to the next position
            write++;
        }
    }

    // Fill the remaining positions with zeroes.
    while (write < nums.length) {
        nums[write] = 0;
        write++;
    }
};