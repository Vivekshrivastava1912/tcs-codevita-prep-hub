import { PyqProblem } from '../types';

export const TAG_PYQS: PyqProblem[] = [
  {
    id: 'tag-chocolate-factory',
    category: 'tag',
    title: 'Chocolate Factory (Push Empty Packets)',
    subtitle: 'Move all 0s to the end while keeping relative order intact',
    season: 'TCS TAG / NQT',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS NQT / TAG • 2024–2026 • Ninja / Digital',
    verificationNote: 'Repeated TCS coding question across NQT & TAG prep sets (matches DSA Sheet #71).',
    difficulty: 'Easy',
    topic: ['Arrays', 'Two Pointers'],
    roleOrTrack: 'Ninja / Digital',
    description:
      'A chocolate factory packs chocolates into N packets represented as an array of integers. Empty packets are denoted by 0. Push all empty packets (0s) to the end of the conveyor belt while maintaining the exact relative order of all non-empty packets.',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated integers',
    outputFormat: 'Single line with N space-separated integers (no trailing space!).',
    constraints: '1 <= N <= 10^5, 0 <= arr[i] <= 10^9',
    samples: [
      {
        input: '8\n4 5 0 1 9 0 5 0',
        output: '4 5 1 9 5 0 0 0',
        explanation: 'Non-zero order preserved: 4, 5, 1, 9, 5; remaining 3 zeros pushed to end.',
      },
    ],
    approach: [
      'Maintain a slow pointer `write = 0`.',
      'Scan `i = 0..N-1`; whenever `arr[i] != 0`, swap `arr[write]` and `arr[i]` and increment `write`.',
      'Print using join/indexed space separation to avoid trailing spaces.',
    ],
    edgeCases: [
      'All zeros or no zeros at all.',
      'N = 1 single element.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    arr = data[1:1+n]
    w = 0
    for i in range(n):
        if arr[i] != 0:
            arr[w], arr[i] = arr[i], arr[w]
            w += 1
    print(" ".join(map(str, arr)))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] != 0) swap(a[w++], a[i]);
    }
    for (int i = 0; i < n; i++)
        cout << a[i] << (i + 1 == n ? "\\n" : " ");
    return 0;
}`,
  },
  {
    id: 'tag-airport-security',
    category: 'tag',
    title: 'Airport Security (Sort Risk Levels 0, 1, 2)',
    subtitle: 'Dutch National Flag single-pass sort',
    season: 'TCS TAG / NQT',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Ninja',
    whereBadge: 'TCS NQT / TAG • 2024–2026 • Digital / Ninja',
    verificationNote: 'Frequently asked TCS coding problem (matches DSA Sheet #77).',
    difficulty: 'Easy',
    topic: ['Arrays', 'Two Pointers'],
    roleOrTrack: 'Ninja / Digital',
    description:
      'Airport security confiscates N items, each assigned a risk severity level of 0, 1, or 2. Sort all items by ascending severity in a single pass with O(1) extra space.',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated values (0, 1, or 2)',
    outputFormat: 'Sorted elements separated by a single space.',
    constraints: '1 <= N <= 10^5',
    samples: [
      {
        input: '7\n1 0 2 0 1 2 1',
        output: '0 0 1 1 1 2 2',
        explanation: 'Grouped in ascending order of risk level: two 0s, three 1s, two 2s.',
      },
    ],
    approach: [
      'Use Dutch National Flag 3 pointers: low = 0, mid = 0, high = N - 1.',
      'If arr[mid] == 0: swap(low, mid), low++, mid++.',
      'If arr[mid] == 1: mid++.',
      'If arr[mid] == 2: swap(mid, high), high-- (do NOT increment mid!).',
    ],
    edgeCases: [
      'Swapping arr[mid] with arr[high] brings an unseen element to mid, so mid must stay put!',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    a = data[1:1+n]
    lo, mid, hi = 0, 0, n - 1
    while mid <= hi:
        if a[mid] == 0:
            a[lo], a[mid] = a[mid], a[lo]
            lo += 1; mid += 1
        elif a[mid] == 1:
            mid += 1
        else:
            a[mid], a[hi] = a[hi], a[mid]
            hi -= 1
    print(" ".join(map(str, a)))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int lo = 0, mid = 0, hi = n - 1;
    while (mid <= hi) {
        if (a[mid] == 0) swap(a[lo++], a[mid++]);
        else if (a[mid] == 1) mid++;
        else swap(a[mid], a[hi--]);
    }
    for (int i = 0; i < n; i++)
        cout << a[i] << (i + 1 == n ? "\\n" : " ");
    return 0;
}`,
  },
  {
    id: 'tag-toggle-bits',
    category: 'tag',
    title: 'Toggle Bits After MSB',
    subtitle: 'Invert all binary bits from MSB down to LSB',
    season: 'TCS TAG / NQT',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS TAG / NQT • 2024–2026 • Digital / Prime',
    verificationNote: 'Common TCS Digital/TAG bit-manipulation coding problem.',
    difficulty: 'Easy',
    topic: ['Bit Manipulation', 'Math'],
    roleOrTrack: 'Digital / Prime',
    description:
      'Given a positive integer N, convert it to binary, toggle every bit starting from the Most Significant Bit (MSB) down to the Least Significant Bit (0→1, 1→0), and print the resulting decimal integer.',
    inputFormat: 'Single integer N.',
    outputFormat: 'Single integer after toggling all bits up to MSB.',
    constraints: '1 <= N <= 10^9',
    samples: [
      {
        input: '10',
        output: '5',
        explanation: '10 in binary is 1010 (4 bits). Mask = 1111 (15). 1010 XOR 1111 = 0101 = 5.',
      },
      {
        input: '7',
        output: '0',
        explanation: '7 in binary is 111. Toggling all 3 bits produces 000 = 0.',
      },
    ],
    approach: [
      'Find bit length k of N.',
      'Build mask = (1 << k) - 1 (k consecutive 1-bits).',
      'Answer = N ^ mask.',
    ],
    edgeCases: [
      'Do NOT use plain `~N` in C++/Python because it flips infinite/32 leading zero bits into negative numbers!',
      'Handle N = 0 → 1 if test cases include 0.',
    ],
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    if n == 0:
        print(1)
        return
    mask = (1 << n.bit_length()) - 1
    print(n ^ mask)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    unsigned long long n;
    if (!(cin >> n)) return 0;
    if (n == 0) { cout << 1 << "\\n"; return 0; }
    unsigned long long mask = 1;
    while (mask <= n) mask <<= 1;
    cout << (n ^ (mask - 1)) << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-sweet-seventeen',
    category: 'tag',
    title: 'Sweet Seventeen (Base-17 to Decimal)',
    subtitle: 'Convert base-17 alphanumeric string to decimal',
    season: 'TCS Classic / NQT',
    year: '2020–2025',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS NQT / Ninja Archive • Classic Slot',
    verificationNote: 'Classic TCS base-conversion PYQ (matches DSA Sheet #19).',
    difficulty: 'Easy',
    topic: ['Strings', 'Base Conversion'],
    roleOrTrack: 'Ninja / Digital',
    description:
      'Given a string representing a number in base 17 (digits 0–9 and A–G / a–g mapping to 10–16), convert it to its decimal (base-10) integer value.',
    inputFormat: 'Single string S representing a base-17 number (up to 4–8 chars).',
    outputFormat: 'Single decimal integer.',
    constraints: 'Valid base-17 characters: 0–9, A–G, a–g',
    samples: [
      {
        input: '23GF',
        output: '10980',
        explanation: '2×17³ + 3×17² + 16×17¹ + 15×17⁰ = 9826 + 867 + 272 + 15 = 10980.',
      },
      {
        input: '1A',
        output: '27',
        explanation: '1×17 + 10 = 27.',
      },
    ],
    approach: [
      'Iterate characters left to right: value = value * 17 + digitValue(ch).',
      'Or in Python simply `int(s, 17)` — always verify manual logic too for interview whiteboard!',
    ],
    edgeCases: [
      'Handle lowercase letters ("a".."g") by uppercasing first.',
    ],
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    s = sys.stdin.read().strip()
    if not s:
        return
    val = 0
    for ch in s.upper():
        d = ord(ch) - ord('0') if '0' <= ch <= '9' else 10 + ord(ch) - ord('A')
        val = val * 17 + d
    print(val)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    if (!(cin >> s)) return 0;
    long long val = 0;
    for (char ch : s) {
        ch = toupper(ch);
        int d = (ch >= '0' && ch <= '9') ? (ch - '0') : (10 + ch - 'A');
        val = val * 17 + d;
    }
    cout << val << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-oddly-even',
    category: 'tag',
    title: 'Oddly Even',
    subtitle: 'Absolute difference between sums of odd and even position digits',
    season: 'TCS Classic / NQT',
    year: '2020–2025',
    round: 'TCS iON Proctored',
    zone: 'Ninja',
    whereBadge: 'TCS NQT / Ninja Archive • Classic Slot',
    verificationNote: 'Classic TCS big-number string processing question.',
    difficulty: 'Easy',
    topic: ['Strings', 'Math'],
    roleOrTrack: 'Ninja',
    description:
      'Given an integer of up to 100 digits, compute the absolute difference between the sum of digits at odd positions (1st, 3rd, 5th, ...) and the sum of digits at even positions (2nd, 4th, 6th, ...).',
    inputFormat: 'Single numeric string (up to 100 digits).',
    outputFormat: 'Single non-negative integer.',
    constraints: '1 <= len(S) <= 100',
    samples: [
      {
        input: '4567',
        output: '2',
        explanation: 'Odd pos (1,3): 4 + 6 = 10. Even pos (2,4): 5 + 7 = 12. |10 - 12| = 2.',
      },
      {
        input: '9834698765123',
        output: '1',
        explanation: 'Odd pos sum: 9+3+6+8+6+1+3 = 36. Even pos sum: 8+4+9+7+5+2 = 35. |36 - 35| = 1.',
      },
    ],
    approach: [
      'Read the input as a STRING (never int/long long in C++ — 100 digits overflows 64-bit!).',
      'Accumulate oddPos (0-indexed even) and evenPos (0-indexed odd), then print abs(oddPos - evenPos).',
    ],
    edgeCases: [
      '100-digit input immediately overflows int/long long in C++ — ALWAYS read as string.',
    ],
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    s = sys.stdin.read().strip()
    if not s:
        return
    odd_sum = sum(int(s[i]) for i in range(0, len(s), 2))
    even_sum = sum(int(s[i]) for i in range(1, len(s), 2))
    print(abs(odd_sum - even_sum))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    if (!(cin >> s)) return 0;
    long long odd = 0, even = 0;
    for (size_t i = 0; i < s.size(); i++) {
        if (i % 2 == 0) odd += s[i] - '0';
        else even += s[i] - '0';
    }
    cout << llabs(odd - even) << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-vehicle-wheels',
    category: 'tag',
    title: 'Vehicle Count (Two & Four Wheelers)',
    subtitle: 'Solve linear equation for TW and FW given V vehicles and W wheels',
    season: 'TCS NQT / TAG',
    year: '2022–2026',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS NQT / TAG • 2022–2026 • Ninja',
    verificationNote: 'Very frequently repeated TCS slot question.',
    difficulty: 'Easy',
    topic: ['Math', 'Edge Cases'],
    roleOrTrack: 'Ninja',
    description:
      'An automobile plant builds Two-Wheelers (TW) and Four-Wheelers (FW). Given total vehicles V and total wheels W, find the exact count of TW and FW. Output "INVALID INPUT" if no valid non-negative integer solution exists.',
    inputFormat: 'Line 1: Total vehicles V\nLine 2: Total wheels W',
    outputFormat: 'Print "TW=<tw> FW=<fw>" or "INVALID INPUT".',
    constraints: '2 <= W, W % 2 == 0, V < W',
    samples: [
      {
        input: '200\n540',
        output: 'TW=130 FW=70',
        explanation: '130 + 70 = 200 vehicles, 130×2 + 70×4 = 260 + 280 = 540 wheels.',
      },
    ],
    approach: [
      'FW = (W - 2*V) / 2 and TW = V - FW.',
      'Validate: W is even, 2*V <= W <= 4*V, V >= 0 (and check problem-specific constraint W >= 2).',
    ],
    edgeCases: [
      'Odd W, W < 2V, or W > 4V must print "INVALID INPUT" (watch exact casing in prompt!).',
    ],
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if len(data) < 2:
        return
    v, w = data[0], data[1]
    if w % 2 != 0 or w < 2 * v or w > 4 * v or w < 2:
        print("INVALID INPUT")
        return
    fw = (w - 2 * v) // 2
    tw = v - fw
    print(f"TW={tw} FW={fw}")

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long v, w;
    if (!(cin >> v >> w)) return 0;
    if (w % 2 != 0 || w < 2 * v || w > 4 * v || w < 2) {
        cout << "INVALID INPUT\\n";
        return 0;
    }
    long long fw = (w - 2 * v) / 2;
    long long tw = v - fw;
    cout << "TW=" << tw << " FW=" << fw << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-budgeted-subarray',
    category: 'tag',
    title: 'Budgeted Subarray (Longest Segment <= K)',
    subtitle: 'Sliding window max contiguous subarray within expense budget K',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS TAG / Digital • 2024–2026 • Digital / Prime',
    verificationNote: 'Representative TCS TAG / Digital optimization pattern requiring O(N) over O(N²) TLE.',
    difficulty: 'Medium',
    topic: ['Arrays', 'Sliding Window'],
    roleOrTrack: 'Digital / Prime',
    description:
      'An array gives the daily cost (non-negative integers) of a project over N days. Given a maximum budget K, find the length of the longest contiguous segment of days whose total cost is at most K. Print 0 if no valid segment exists.',
    inputFormat: 'Line 1: N and K\nLine 2: N space-separated non-negative costs',
    outputFormat: 'Single integer: max length of valid subarray.',
    constraints: '1 <= N <= 10^5, 0 <= cost[i], K <= 10^9',
    samples: [
      {
        input: '6 8\n2 5 1 1 2 4',
        output: '4',
        explanation: 'Subarray [1, 1, 2, 4] sums to 8 (<= 8) with length 4 (and [5,1,1] has len 3).',
      },
    ],
    approach: [
      'Because costs are non-negative, use a classic expanding/shrinking Two-Pointer Sliding Window.',
      'Add arr[right] to curSum; while curSum > K, subtract arr[left] and advance left.',
      'Track max(best, right - left + 1) in O(N) time.',
    ],
    edgeCases: [
      'If costs can be NEGATIVE (Prime twist!), sliding window breaks — switch to Prefix Sum + Monotonic Queue/Map.',
      'Use 64-bit integer for curSum.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, k = data[0], data[1]
    a = data[2:2+n]
    left = cur = best = 0
    for right in range(n):
        cur += a[right]
        while cur > k and left <= right:
            cur -= a[left]
            left += 1
        best = max(best, right - left + 1)
    print(best)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long cur = 0;
    int left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        cur += a[right];
        while (cur > k && left <= right) cur -= a[left++];
        best = max(best, right - left + 1);
    }
    cout << best << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-prime-factor-digit-sum',
    category: 'tag',
    title: 'Prime Factorization Digit Sum',
    subtitle: 'Sum all digits of every prime factor of N (with or without multiplicity)',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS TAG • 2024–2026 • Digital / Prime',
    verificationNote: 'Common TCS TAG / Digital number-theory pattern (matches DSA Sheet #17).',
    difficulty: 'Easy',
    topic: ['Number Theory', 'Digits'],
    roleOrTrack: 'Digital / Prime',
    description:
      'Given a positive integer N, find its prime factors (counted with multiplicity) and output the sum of all individual digits of those prime factors. (e.g., if prime factor is 13, add 1 + 3 = 4.)',
    inputFormat: 'Single integer N.',
    outputFormat: 'Single integer: total digit sum of prime factors.',
    constraints: '2 <= N <= 10^12',
    samples: [
      {
        input: '378',
        output: '18',
        explanation: '378 = 2 × 3 × 3 × 3 × 7. Digit sum = 2 + 3 + 3 + 3 + 7 = 18.',
      },
      {
        input: '26',
        output: '6',
        explanation: '26 = 2 × 13. Digits of 2 and 13 → 2 + (1 + 3) = 6.',
      },
    ],
    approach: [
      'Factorize N by trial division up to sqrt(N).',
      'For each extracted prime factor p, add digitSum(p) once per occurrence (multiplicity).',
      'If remaining N > 1 at the end, add digitSum(N) as the final prime factor.',
    ],
    edgeCases: [
      'Re-read whether prompt asks for DISTINCT prime factors or WITH multiplicity (Smith-number style uses multiplicity).',
      'Be careful when a prime factor has multiple digits (e.g., 13 contributes 1 + 3 = 4, not 13).',
    ],
    timeComplexity: 'O(√N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def dsum(x):
    s = 0
    while x:
        s += x % 10
        x //= 10
    return s

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    ans = 0
    d = 2
    while d * d <= n:
        while n % d == 0:
            ans += dsum(d)
            n //= d
        d += 1
    if n > 1:
        ans += dsum(n)
    print(ans)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int dsum(long long x) {
    int s = 0;
    while (x > 0) { s += x % 10; x /= 10; }
    return s;
}

int main() {
    long long n;
    if (!(cin >> n)) return 0;
    int ans = 0;
    for (long long d = 2; d * d <= n; d++) {
        while (n % d == 0) {
            ans += dsum(d);
            n /= d;
        }
    }
    if (n > 1) ans += dsum(n);
    cout << ans << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-first-non-repeating',
    category: 'tag',
    title: 'First Non-Repeating Character',
    subtitle: 'First character with frequency exactly 1 preserving order',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS TAG / Digital • 2024–2026 • Ninja / Digital',
    verificationNote: 'Classic TCS string + HashMap question (matches DSA Sheet #36).',
    difficulty: 'Easy',
    topic: ['Strings', 'HashMap'],
    roleOrTrack: 'Ninja / Digital',
    description:
      'Given a string S, find and print the first character that appears exactly once in S. If every character repeats, print -1.',
    inputFormat: 'Single string S.',
    outputFormat: 'First unique character, or -1 if none exists.',
    constraints: '1 <= |S| <= 10^5',
    samples: [
      {
        input: 'swiss',
        output: 'w',
        explanation: 'Frequencies: s=3, w=1, i=1. First unique character in order is "w".',
      },
      {
        input: 'aabbcc',
        output: '-1',
        explanation: 'No character has frequency 1 → -1.',
      },
    ],
    approach: [
      'Pass 1: Count character frequencies using Counter / unordered_map / int[256].',
      'Pass 2: Iterate S from left to right and return the first char with freq == 1.',
    ],
    edgeCases: [
      'Don’t check only adjacent characters — a character may repeat much later in the string!',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(K)',
    pythonCode: `import sys
from collections import Counter

def solve():
    s = sys.stdin.read().strip()
    if not s:
        return
    freq = Counter(s)
    for ch in s:
        if freq[ch] == 1:
            print(ch)
            return
    print(-1)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    if (!(cin >> s)) return 0;
    int freq[256] = {0};
    for (unsigned char c : s) freq[c]++;
    for (unsigned char c : s) {
        if (freq[c] == 1) {
            cout << (char)c << "\\n";
            return 0;
        }
    }
    cout << -1 << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-equilibrium-index',
    category: 'tag',
    title: 'Equilibrium Index of an Array',
    subtitle: 'First index where left sum equals right sum',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS TAG / NQT • 2024–2026 • Ninja / Digital',
    verificationNote: 'Frequently repeated TCS prefix-sum question (matches DSA Sheet #99).',
    difficulty: 'Easy',
    topic: ['Arrays', 'Prefix Sum'],
    roleOrTrack: 'Ninja / Digital',
    description:
      'Given an array of N integers (can include negatives), find the smallest 0-based index i such that the sum of elements strictly to its left equals the sum of elements strictly to its right. Print -1 if no such index exists.',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated integers',
    outputFormat: 'Single integer: smallest equilibrium index, or -1.',
    constraints: '1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9',
    samples: [
      {
        input: '6\n1 7 3 6 5 6',
        output: '3',
        explanation: 'At index 3 (value 6): left = 1+7+3 = 11, right = 5+6 = 11.',
      },
      {
        input: '3\n2 1 -1',
        output: '0',
        explanation: 'At index 0: left = 0, right = 1 + (-1) = 0.',
      },
    ],
    approach: [
      'Compute total = sum(arr) once.',
      'Loop i from 0..N-1 keeping running leftSum; rightSum = total - leftSum - arr[i].',
      'Return i immediately when leftSum == rightSum; otherwise update leftSum += arr[i].',
    ],
    edgeCases: [
      'Check index 0 and index N-1 properly (empty side has sum 0).',
      'Use 64-bit integer for total/leftSum because values can be up to ±10^9.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    a = data[1:1+n]
    total = sum(a)
    left = 0
    for i, x in enumerate(a):
        if left == total - left - x:
            print(i)
            return
        left += x
    print(-1)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; total += a[i]; }
    long long left = 0;
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) {
            cout << i << "\\n";
            return 0;
        }
        left += a[i];
    }
    cout << -1 << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-subarray-sum-k',
    category: 'tag',
    title: 'Count Subarrays with Sum Equals K',
    subtitle: 'Prefix sum + HashMap handling negative values',
    season: 'TCS TAG / Prime',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS TAG / Prime • 2024–2026 • Digital / Prime',
    verificationNote: 'High-yield TCS Prime/Digital optimization pattern (matches DSA Sheet #84).',
    difficulty: 'Medium',
    topic: ['Arrays', 'HashMap', 'Prefix Sum'],
    roleOrTrack: 'Prime',
    description:
      'Given an array of N integers (positive, zero, or negative) and a target integer K, count the total number of contiguous subarrays whose elements sum exactly to K.',
    inputFormat: 'Line 1: N and K\nLine 2: N space-separated integers',
    outputFormat: 'Single integer: count of valid subarrays.',
    constraints: '1 <= N <= 10^5, -10^9 <= arr[i], K <= 10^9',
    samples: [
      {
        input: '5 3\n1 2 3 -3 3',
        output: '5',
        explanation: 'Subarrays summing to 3: [1,2], [3] (idx 2), [1,2,3,-3], [3] (idx 4), [3,-3,3] → total 5.',
      },
    ],
    approach: [
      'Track running prefix sum `pref` and HashMap `seen` initialized with `{0: 1}`.',
      'At each element, add `seen[pref - K]` to answer, then increment `seen[pref]`.',
    ],
    edgeCases: [
      'Never use Sliding Window when negative numbers exist — it fails silently on hidden test cases!',
      'Count can reach N*(N+1)/2 (~5e9), so use 64-bit integer in C++.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys
from collections import defaultdict

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, k = data[0], data[1]
    a = data[2:2+n]
    seen = defaultdict(int)
    seen[0] = 1
    pref = ans = 0
    for x in a:
        pref += x
        ans += seen[pref - k]
        seen[pref] += 1
    print(ans)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long k;
    if (!(cin >> n >> k)) return 0;
    unordered_map<long long, long long> seen;
    seen[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref += x;
        auto it = seen.find(pref - k);
        if (it != seen.end()) ans += it->second;
        seen[pref]++;
    }
    cout << ans << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-matrix-rotate-90',
    category: 'tag',
    title: 'Rotate Matrix 90° Clockwise In-Place',
    subtitle: 'Transpose + reverse every row for N×N grids',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS TAG / Digital • 2024–2026 • Digital / Prime',
    verificationNote: 'Classic TCS matrix-manipulation pattern asked in Digital/Prime coding slots.',
    difficulty: 'Medium',
    topic: ['Matrix', 'Arrays'],
    roleOrTrack: 'Digital / Prime',
    description:
      'Given an N×N matrix of integers, rotate the matrix by 90 degrees clockwise in-place (without allocating a second N×N matrix) and print the rotated matrix.',
    inputFormat: 'Line 1: Integer N\nNext N lines: N space-separated integers',
    outputFormat: 'N lines, each with N space-separated integers (no trailing spaces).',
    constraints: '1 <= N <= 500',
    samples: [
      {
        input: '3\n1 2 3\n4 5 6\n7 8 9',
        output: '7 4 1\n8 5 2\n9 6 3',
        explanation: 'Transpose gives [[1,4,7],[2,5,8],[3,6,9]]; reversing each row gives [[7,4,1],[8,5,2],[9,6,3]].',
      },
    ],
    approach: [
      'Step 1: Transpose in-place by swapping mat[i][j] with mat[j][i] for all j > i.',
      'Step 2: Reverse every row i in-place.',
      '(For 90° counter-clockwise: reverse each row first, then transpose!)',
    ],
    edgeCases: [
      'Only loop j from i+1..N-1 during transpose — looping from 0 swaps twice and leaves matrix unchanged!',
    ],
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(1) extra',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    mat = [data[1 + i*n : 1 + (i+1)*n] for i in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            mat[i][j], mat[j][i] = mat[j][i], mat[i][j]
    for row in mat:
        row.reverse()
        print(" ".join(map(str, row)))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<vector<int>> m(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> m[i][j];
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) swap(m[i][j], m[j][i]);
    for (int i = 0; i < n; i++) {
        reverse(m[i].begin(), m[i].end());
        for (int j = 0; j < n; j++)
            cout << m[i][j] << (j + 1 == n ? "\\n" : " ");
    }
    return 0;
}`,
  },
];
