/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function(s, t) {
    let i = 0; // Position in s.
    let j = 0; // Position in t.

    while (i < s.length && j < t.length) {
      if (s[i] === t[j]) {
       i++;
     }
    j++;
    }
    // Check whether all characters in s were found.
    return i === s.length;
};