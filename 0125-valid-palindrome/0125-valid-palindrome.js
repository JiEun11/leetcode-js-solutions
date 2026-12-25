/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    // Start from both ends of the string.
    let left = 0;
    let right = s.length-1;

    while (left < right) {
        // Check whether each character is a letter or digit.
        const isLeftDigitOrLetter = /[a-z0-9]/i.test(s[left]);
        const isRightDigitOrLetter = /[a-z0-9]/i.test(s[right]);

        // Skip non-alphanumeric characters on the left.
        if (!isLeftDigitOrLetter) {
            left++;
            continue;
        }
        
        // Skip non-alphanumeric characters on the right.
        if (!isRightDigitOrLetter) {
            right--;
            continue;
        }

        // A mismatched pair means the string is not a palindrome.
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }

        // Move inward to compare the next pair.
        else {
            left++;
            right--;
        }
    }
    // All character pairs matched.
    return true;
};