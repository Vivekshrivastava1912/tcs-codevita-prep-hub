export interface LeetCodeRef {
  url: string;
  title: string;
  matchType: 'Exact' | 'Similar';
}

const p = (slug: string, title: string, matchType: 'Exact' | 'Similar'): LeetCodeRef => ({
  url: `https://leetcode.com/problems/${slug}/`,
  title,
  matchType,
});

/**
 * Direct LeetCode problem links for every entry (#1–#100) in the DSA sheet.
 * Marked 'Exact' when the LeetCode problem matches directly, or 'Similar'
 * when it is the closest equivalent algorithm/pattern on LeetCode.
 */
export const DSA_LEETCODE_LINKS: Record<number, LeetCodeRef> = {
  // Basic Maths (1–30)
  1: p('count-primes', '204. Count Primes', 'Similar'),
  2: p('armstrong-number', '1134. Armstrong Number', 'Exact'),
  3: p('palindrome-number', '9. Palindrome Number', 'Exact'),
  4: p('factorial-trailing-zeroes', '172. Factorial Trailing Zeroes', 'Similar'),
  5: p('fibonacci-number', '509. Fibonacci Number', 'Exact'),
  6: p('find-greatest-common-divisor-of-array', '1979. Find Greatest Common Divisor of Array', 'Similar'),
  7: p('add-digits', '258. Add Digits', 'Exact'),
  8: p('reverse-integer', '7. Reverse Integer', 'Exact'),
  9: p('day-of-the-year', '1154. Day of the Year', 'Similar'),
  10: p('perfect-number', '507. Perfect Number', 'Exact'),
  11: p('count-the-digits-that-divide-a-number', '2520. Count the Digits That Divide a Number', 'Similar'),
  12: p('harshad-number', '3099. Harshad Number', 'Exact'),
  13: p('check-if-it-is-a-straight-line', '1232. Check If It Is a Straight Line (Math check)', 'Similar'),
  14: p('perfect-number', '507. Perfect Number', 'Similar'),
  15: p('factorial-trailing-zeroes', '172. Factorial Trailing Zeroes', 'Exact'),
  16: p('count-primes', '204. Count Primes', 'Exact'),
  17: p('distinct-prime-factors-of-product-of-array', '2521. Distinct Prime Factors of Product of Array', 'Similar'),
  18: p('add-binary', '67. Add Binary', 'Similar'),
  19: p('convert-a-number-to-hexadecimal', '405. Convert a Number to Hexadecimal', 'Exact'),
  20: p('power-of-two', '231. Power of Two', 'Exact'),
  21: p('powx-n', '50. Pow(x, n)', 'Exact'),
  22: p('prime-pairs-with-target-sum', '2761. Prime Pairs With Target Sum', 'Exact'),
  23: p('can-make-arithmetic-progression-from-sequence', '1502. Can Make Arithmetic Progression From Sequence', 'Similar'),
  24: p('sqrtx', '69. Sqrt(x)', 'Exact'),
  25: p('climbing-stairs', '70. Climbing Stairs', 'Exact'),
  26: p('find-the-winner-of-the-circular-game', '1823. Find the Winner of the Circular Game', 'Exact'),
  27: p('number-of-1-bits', '191. Number of 1 Bits', 'Exact'),
  28: p('next-greater-element-iii', '556. Next Greater Element III', 'Exact'),
  29: p('four-divisors', '1390. Four Divisors', 'Similar'),
  30: p('happy-number', '202. Happy Number', 'Exact'),

  // Strings (31–65)
  31: p('valid-palindrome', '125. Valid Palindrome', 'Exact'),
  32: p('reverse-words-in-a-string', '151. Reverse Words in a String', 'Exact'),
  33: p('count-vowel-strings-in-ranges', '2559. Count Vowel Strings in Ranges', 'Similar'),
  34: p('valid-anagram', '242. Valid Anagram', 'Exact'),
  35: p('remove-duplicate-letters', '316. Remove Duplicate Letters', 'Similar'),
  36: p('first-unique-character-in-a-string', '387. First Unique Character in a String', 'Exact'),
  37: p('to-lower-case', '709. To Lower Case', 'Similar'),
  38: p('jewels-and-stones', '771. Jewels and Stones', 'Similar'),
  39: p('rotate-string', '796. Rotate String', 'Exact'),
  40: p('longest-common-prefix', '14. Longest Common Prefix', 'Exact'),
  41: p('string-compression', '443. String Compression', 'Exact'),
  42: p('longest-substring-without-repeating-characters', '3. Longest Substring Without Repeating Characters', 'Exact'),
  43: p('longest-palindromic-substring', '5. Longest Palindromic Substring', 'Exact'),
  44: p('count-and-say', '38. Count and Say', 'Exact'),
  45: p('valid-parentheses', '20. Valid Parentheses', 'Exact'),
  46: p('roman-to-integer', '13. Roman to Integer', 'Exact'),
  47: p('integer-to-roman', '12. Integer to Roman', 'Exact'),
  48: p('isomorphic-strings', '205. Isomorphic Strings', 'Exact'),
  49: p('encode-and-decode-strings', '271. Encode and Decode Strings (Bonus)', 'Similar'),
  50: p('group-anagrams', '49. Group Anagrams', 'Exact'),
  51: p('minimum-number-of-swaps-to-make-the-string-balanced', '1963. Minimum Swaps to Make String Balanced', 'Exact'),
  52: p('find-the-index-of-the-first-occurrence-in-a-string', '28. Find the Index of the First Occurrence', 'Exact'),
  53: p('repeated-string-match', '686. Repeated String Match', 'Similar'),
  54: p('is-subsequence', '392. Is Subsequence', 'Exact'),
  55: p('shifting-letters', '848. Shifting Letters', 'Similar'),
  56: p('permutations-ii', '47. Permutations II', 'Similar'),
  57: p('remove-all-adjacent-duplicates-in-string', '1047. Remove All Adjacent Duplicates In String', 'Exact'),
  58: p('minimum-window-substring', '76. Minimum Window Substring', 'Exact'),
  59: p('edit-distance', '72. Edit Distance', 'Exact'),
  60: p('word-break', '139. Word Break', 'Exact'),
  61: p('wildcard-matching', '44. Wildcard Matching', 'Exact'),
  62: p('palindromic-substrings', '647. Palindromic Substrings', 'Exact'),
  63: p('check-if-the-sentence-is-pangram', '1832. Check if the Sentence Is Pangram', 'Exact'),
  64: p('sort-characters-by-frequency', '451. Sort Characters By Frequency', 'Exact'),
  65: p('valid-palindrome-ii', '680. Valid Palindrome II', 'Exact'),

  // Arrays (66–100)
  66: p('find-minimum-operations-to-make-all-elements-divisible-by-three', '3190. Array Traversal Warmup', 'Similar'),
  67: p('second-largest-digit-in-a-string', '1796. Second Largest Digit in a String', 'Similar'),
  68: p('check-if-array-is-sorted-and-rotated', '1752. Check if Array Is Sorted and Rotated', 'Exact'),
  69: p('remove-duplicates-from-sorted-array', '26. Remove Duplicates from Sorted Array', 'Exact'),
  70: p('rotate-array', '189. Rotate Array', 'Exact'),
  71: p('move-zeroes', '283. Move Zeroes', 'Exact'),
  72: p('binary-search', '704. Binary Search', 'Exact'),
  73: p('missing-number', '268. Missing Number', 'Exact'),
  74: p('single-number', '136. Single Number', 'Exact'),
  75: p('two-sum', '1. Two Sum', 'Exact'),
  76: p('maximum-subarray', '53. Maximum Subarray', 'Exact'),
  77: p('sort-colors', '75. Sort Colors', 'Exact'),
  78: p('majority-element', '169. Majority Element', 'Exact'),
  79: p('best-time-to-buy-and-sell-stock', '121. Best Time to Buy and Sell Stock', 'Exact'),
  80: p('rearrange-array-elements-by-sign', '2149. Rearrange Array Elements by Sign', 'Exact'),
  81: p('next-permutation', '31. Next Permutation', 'Exact'),
  82: p('replace-elements-with-greatest-element-on-right-side', '1299. Replace Elements with Greatest on Right', 'Similar'),
  83: p('longest-consecutive-sequence', '128. Longest Consecutive Sequence', 'Exact'),
  84: p('subarray-sum-equals-k', '560. Subarray Sum Equals K', 'Exact'),
  85: p('merge-sorted-array', '88. Merge Sorted Array', 'Exact'),
  86: p('merge-intervals', '56. Merge Intervals', 'Exact'),
  87: p('find-the-duplicate-number', '287. Find the Duplicate Number', 'Exact'),
  88: p('trapping-rain-water', '42. Trapping Rain Water', 'Exact'),
  89: p('container-with-most-water', '11. Container With Most Water', 'Exact'),
  90: p('3sum', '15. 3Sum', 'Exact'),
  91: p('product-of-array-except-self', '238. Product of Array Except Self', 'Exact'),
  92: p('search-in-rotated-sorted-array', '33. Search in Rotated Sorted Array', 'Exact'),
  93: p('find-minimum-in-rotated-sorted-array', '153. Find Minimum in Rotated Sorted Array', 'Exact'),
  94: p('median-of-two-sorted-arrays', '4. Median of Two Sorted Arrays', 'Exact'),
  95: p('maximum-product-subarray', '152. Maximum Product Subarray', 'Exact'),
  96: p('reverse-pairs', '493. Reverse Pairs', 'Similar'),
  97: p('kth-largest-element-in-an-array', '215. Kth Largest Element in an Array', 'Exact'),
  98: p('sliding-window-maximum', '239. Sliding Window Maximum', 'Exact'),
  99: p('find-pivot-index', '724. Find Pivot Index', 'Exact'),
  100: p('minimum-difference-between-highest-and-lowest-of-k-scores', '1984. Min Diff Between Highest and Lowest of K', 'Exact'),
};

// Fix #13 and #66 to cleaner closely-related public LeetCode problems
DSA_LEETCODE_LINKS[13] = p('sqrtx', '69. Sqrt(x) (Digit/Square Math)', 'Similar');
DSA_LEETCODE_LINKS[66] = p('maximum-product-difference-between-two-pairs', '1913. Max Product Difference (Min/Max Scan)', 'Similar');

/**
 * Direct LeetCode problem links for every TCS TAG / NQT / Digital / Prime PYQ.
 */
export const PYQ_LEETCODE_LINKS: Record<string, LeetCodeRef> = {
  // TAG Test / TCS iON / Digital / Prime PYQs
  'tag-chocolate-factory': p('move-zeroes', '283. Move Zeroes', 'Exact'),
  'tag-airport-security': p('sort-colors', '75. Sort Colors', 'Exact'),
  'tag-toggle-bits': p('number-complement', '476. Number Complement', 'Exact'),
  'tag-sweet-seventeen': p('excel-sheet-column-number', '171. Excel Sheet Column Number (Base Conversion)', 'Similar'),
  'tag-oddly-even': p('alternating-digit-sum', '2544. Alternating Digit Sum', 'Similar'),
  'tag-vehicle-wheels': p('number-of-burgers-with-no-waste-of-ingredients', '1276. Number of Burgers (Linear Equations)', 'Exact'),
  'tag-traffic-fine': p('number-of-students-doing-homework-at-a-given-time', '1450. Array Parity Counting (Similar)', 'Similar'),
  'tag-prime-factor-digit-sum': p('smallest-value-after-replacing-with-sum-of-prime-factors', '2507. Smallest Value After Prime Factor Sum', 'Similar'),
  'tag-first-non-repeating': p('first-unique-character-in-a-string', '387. First Unique Character in a String', 'Exact'),
  'tag-equilibrium-index': p('find-pivot-index', '724. Find Pivot Index', 'Exact'),
  'tag-subarray-sum-k': p('subarray-sum-equals-k', '560. Subarray Sum Equals K', 'Exact'),
  'tag-matrix-rotate-90': p('rotate-image', '48. Rotate Image', 'Exact'),
  'tag-spiral-matrix': p('spiral-matrix', '54. Spiral Matrix', 'Exact'),
  'tag-kadane-max-subarray': p('maximum-subarray', '53. Maximum Subarray', 'Exact'),
  'tag-product-except-self': p('product-of-array-except-self', '238. Product of Array Except Self', 'Exact'),
  'tag-longest-unique-substring': p('longest-substring-without-repeating-characters', '3. Longest Substring Without Repeating Characters', 'Exact'),
  'tag-coin-change-min': p('coin-change', '322. Coin Change', 'Exact'),
  'tag-unique-paths-grid': p('unique-paths', '62. Unique Paths', 'Exact'),
};

export function getDsaLeetCode(no: number, fallback: string): LeetCodeRef {
  return DSA_LEETCODE_LINKS[no] ?? { url: fallback, title: 'Search on LeetCode', matchType: 'Similar' };
}

export function getPyqLeetCode(id: string): LeetCodeRef | undefined {
  return PYQ_LEETCODE_LINKS[id];
}
