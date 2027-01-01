import { PyqProblem } from '../types';

export const TAG_PYQS: PyqProblem[] = [
  {
    id: 'tag-chocolate-factory',
    category: 'tag',
    title: 'Chocolate Factory (Push Empty Packets)',
    subtitle: 'Move all 0s to the end while keeping relative order intact',
    season: 'TCS NQT / TAG',
    year: '2022–2026',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS NQT / TAG • Verified PrepInsta & GfG • Ninja / Digital',
    verificationNote: 'Frequently reported TCS NQT / Digital coding problem (matches DSA Sheet #71).',
    sourceName: 'PrepInsta',
    sourceUrl: 'https://prepinsta.com/tcs-coding-questions/',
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
    whereBadge: 'TCS NQT • Verified PrepInsta & CampusMonk • Digital / Ninja',
    verificationNote: 'Documented in TCS NQT coding archives (matches DSA Sheet #77).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-coding-interview-questions/',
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
    whereBadge: 'TCS NQT / TAG • Verified PrepInsta Archive • Digital / Prime',
    verificationNote: 'Documented in PrepInsta TCS NQT coding archives.',
    sourceName: 'PrepInsta',
    sourceUrl: 'https://prepinsta.com/tcs-coding-questions/',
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
    whereBadge: 'TCS NQT • Verified PrepInsta Archive • Ninja / Digital',
    verificationNote: 'Documented in PrepInsta TCS coding archives (matches DSA Sheet #19).',
    sourceName: 'PrepInsta',
    sourceUrl: 'https://prepinsta.com/tcs-coding-questions/',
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
    whereBadge: 'TCS NQT • Verified PrepInsta Archive • Ninja',
    verificationNote: 'Documented in PrepInsta TCS coding archives.',
    sourceName: 'PrepInsta',
    sourceUrl: 'https://prepinsta.com/tcs-coding-questions/',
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
    whereBadge: 'TCS NQT • Verified PrepInsta Archive • Ninja',
    verificationNote: 'Frequently reported TCS slot problem on PrepInsta.',
    sourceName: 'PrepInsta',
    sourceUrl: 'https://prepinsta.com/tcs-coding-questions/',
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
    id: 'tag-traffic-fine',
    category: 'tag',
    title: 'Traffic Fine (Odd-Even Vehicles)',
    subtitle: 'Calculate total fine collected based on date parity and registration digits',
    season: 'TCS NQT / TAG',
    year: '2022–2025',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS NQT • Verified PrepInsta Archive • Ninja / Digital',
    verificationNote: 'Documented directly in PrepInsta TCS NQT coding archives (odd-even pollution control rule).',
    sourceName: 'PrepInsta',
    sourceUrl: 'https://prepinsta.com/tcs-coding-questions/',
    difficulty: 'Easy',
    topic: ['Arrays', 'Simulation'],
    roleOrTrack: 'Ninja / Digital',
    description:
      'Traffic police enforce an odd-even vehicle rule: on an even date D, vehicles whose last registration digit is odd are fined X each; on an odd date D, vehicles whose last registration digit is even are fined X each. Given N vehicle digits, date D, and fine X, print the total fine collected.',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated integers (last digits)\nLine 3: Two integers D (date) and X (fine per violation)',
    outputFormat: 'Single integer: total fine collected.',
    constraints: '1 <= N <= 10^5, 1 <= D <= 31, 0 <= X <= 10^5',
    samples: [
      {
        input: '4\n5 2 3 7\n12 200',
        output: '600',
        explanation: 'Date 12 is even, so odd digits (5, 3, 7) violate the rule → 3 × 200 = 600.',
      },
      {
        input: '5\n2 4 6 8 1\n15 500',
        output: '2000',
        explanation: 'Date 15 is odd, so even digits (2, 4, 6, 8) violate the rule → 4 × 500 = 2000.',
      },
    ],
    approach: [
      'Determine target violating parity: `badParity = 1 - (D % 2)` (even date fines odd digits; odd date fines even digits).',
      'Count elements where `abs(digit) % 2 == badParity` and multiply count by X.',
    ],
    edgeCases: [
      'If D < 1 or D > 31 (if problem validates date range), handle accordingly per prompt.',
      'Use 64-bit integer for count * X when N and X are large.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    digits = data[1:1+n]
    d, x = data[1+n], data[2+n]
    bad_parity = 1 - (d % 2)
    violations = sum(1 for v in digits if abs(v) % 2 == bad_parity)
    print(violations * x)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int d; long long x;
    cin >> d >> x;
    int bad = 1 - (d % 2);
    long long violations = 0;
    for (long long v : a)
        if (llabs(v) % 2 == bad) violations++;
    cout << violations * x << "\\n";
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
    whereBadge: 'TCS TAG Experience • GeeksforGeeks Reported • Digital / Prime',
    verificationNote: 'Prime factorization is explicitly reported in GeeksforGeeks TCS TAG Test experiences (matches DSA Sheet #17).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-coding-interview-questions/',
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
    whereBadge: 'TCS Coding Sheet • GeeksforGeeks • Ninja / Digital',
    verificationNote: 'Core TCS string and HashMap problem from GeeksforGeeks TCS coding sheet (matches DSA Sheet #36).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-coding-interview-questions/',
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
    whereBadge: 'TCS NQT Sheet • GeeksforGeeks • Ninja / Digital',
    verificationNote: 'Listed on GeeksforGeeks TCS NQT coding sheet (matches DSA Sheet #99).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-nqt-preparation-guide/',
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
    whereBadge: 'TCS Digital / Prime • LeetCode & GfG • Prime',
    verificationNote: 'Reported across TCS Digital/Prime coding guides (matches DSA Sheet #84).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-coding-interview-questions/',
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
    whereBadge: 'TCS Digital / Prime • LeetCode & GfG • Digital / Prime',
    verificationNote: 'Repeated TCS Digital/Prime matrix pattern reported on LeetCode Discuss and GfG.',
    sourceName: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/rotate-image/',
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
  {
    id: 'tag-spiral-matrix',
    category: 'tag',
    title: 'Spiral Matrix Traversal',
    subtitle: 'Print an R×C matrix in clockwise spiral order',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS Digital / Prime • GeeksforGeeks • Digital / Prime',
    verificationNote: 'Listed on GeeksforGeeks TCS Digital coding resources.',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-nqt-preparation-guide/',
    difficulty: 'Medium',
    topic: ['Matrix', 'Simulation'],
    roleOrTrack: 'Digital / Prime',
    description:
      'Given an R × C matrix of integers, print all its elements in clockwise spiral order starting from the top-left corner (0, 0).',
    inputFormat: 'Line 1: R and C\nNext R lines: C space-separated integers',
    outputFormat: 'Single line with R×C space-separated integers (no trailing space).',
    constraints: '1 <= R, C <= 500',
    samples: [
      {
        input: '3 3\n1 2 3\n4 5 6\n7 8 9',
        output: '1 2 3 6 9 8 7 4 5',
        explanation: 'Top row → Right col → Bottom row (rev) → Left col (rev) → center 5.',
      },
    ],
    approach: [
      'Maintain four boundaries: top = 0, bottom = R - 1, left = 0, right = C - 1.',
      'Traverse top row, right col, bottom row (if top <= bottom), and left col (if left <= right), shrinking each boundary after its pass.',
    ],
    edgeCases: [
      'Single row (R=1) or single column (C=1) causes duplicate prints if you skip the `top <= bottom` and `left <= right` checks!',
    ],
    timeComplexity: 'O(R·C)',
    spaceComplexity: 'O(1) extra',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    r, c = data[0], data[1]
    mat = [data[2 + i*c : 2 + (i+1)*c] for i in range(r)]
    top, bot, left, right = 0, r - 1, 0, c - 1
    out = []
    while top <= bot and left <= right:
        for j in range(left, right + 1):
            out.append(mat[top][j])
        top += 1
        for i in range(top, bot + 1):
            out.append(mat[i][right])
        right -= 1
        if top <= bot:
            for j in range(right, left - 1, -1):
                out.append(mat[bot][j])
            bot -= 1
        if left <= right:
            for i in range(bot, top - 1, -1):
                out.append(mat[i][left])
            left += 1
    print(" ".join(map(str, out)))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    if (!(cin >> r >> c)) return 0;
    vector<vector<int>> m(r, vector<int>(c));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) cin >> m[i][j];
    int top = 0, bot = r - 1, left = 0, right = c - 1;
    vector<int> out;
    while (top <= bot && left <= right) {
        for (int j = left; j <= right; j++) out.push_back(m[top][j]);
        top++;
        for (int i = top; i <= bot; i++) out.push_back(m[i][right]);
        right--;
        if (top <= bot) {
            for (int j = right; j >= left; j--) out.push_back(m[bot][j]);
            bot--;
        }
        if (left <= right) {
            for (int i = bot; i >= top; i--) out.push_back(m[i][left]);
            left++;
        }
    }
    for (size_t i = 0; i < out.size(); i++)
        cout << out[i] << (i + 1 == out.size() ? "\\n" : " ");
    return 0;
}`,
  },
  {
    id: 'tag-kadane-max-subarray',
    category: 'tag',
    title: "Maximum Subarray Sum (Kadane's)",
    subtitle: 'Largest sum of any contiguous non-empty subarray',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Ninja / Digital',
    whereBadge: 'TCS NQT Sheet • GeeksforGeeks • Ninja / Digital',
    verificationNote: 'Core TCS NQT array DP problem (matches DSA Sheet #76).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-nqt-preparation-guide/',
    difficulty: 'Medium',
    topic: ['Arrays', 'DP'],
    roleOrTrack: 'Digital / Ninja',
    description:
      'Given an array of N integers (may include negative numbers), find the maximum possible sum of any non-empty contiguous subarray.',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated integers',
    outputFormat: 'Single integer: maximum contiguous subarray sum.',
    constraints: '1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9',
    samples: [
      {
        input: '9\n-2 1 -3 4 -1 2 1 -5 4',
        output: '6',
        explanation: 'Optimal contiguous subarray is [4, -1, 2, 1] with sum 6.',
      },
      {
        input: '3\n-5 -2 -8',
        output: '-2',
        explanation: 'All negative — pick the largest single element -2.',
      },
    ],
    approach: [
      'Initialize cur = arr[0] and best = arr[0] (never 0!).',
      'For each subsequent x, update cur = max(x, cur + x) and best = max(best, cur).',
    ],
    edgeCases: [
      'All-negative arrays fail if `best` starts at 0.',
      'Use 64-bit integer (`long long`) in C++.',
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
    cur = best = a[0]
    for x in a[1:]:
        cur = x if x > cur + x else cur + x
        if cur > best:
            best = cur
    print(best)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    long long x; cin >> x;
    long long cur = x, best = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-product-except-self',
    category: 'tag',
    title: 'Product of Array Except Self',
    subtitle: 'Compute excluded products in O(N) without division',
    season: 'TCS TAG / Prime',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS Digital / Prime • GeeksforGeeks • Digital / Prime',
    verificationNote: 'Frequently listed in TCS Digital/Prime prep sets (matches DSA Sheet #91).',
    sourceName: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/tcs-coding-interview-questions/',
    difficulty: 'Medium',
    topic: ['Arrays', 'Prefix Sum'],
    roleOrTrack: 'Digital / Prime',
    description:
      'Given an integer array of length N, return an array where output[i] equals the product of every element in the array except arr[i], without using the division operator.',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated integers',
    outputFormat: 'N space-separated integers (no trailing space).',
    constraints: '2 <= N <= 10^5, -30 <= arr[i] <= 30 (fits in 64-bit)',
    samples: [
      {
        input: '4\n1 2 3 4',
        output: '24 12 8 6',
        explanation: 'Excluding each element: 2×3×4=24, 1×3×4=12, 1×2×4=8, 1×2×3=6.',
      },
      {
        input: '5\n-1 1 0 -3 3',
        output: '0 0 9 0 0',
        explanation: 'Only index 2 (the zero itself) excludes the zero, giving (-1)×1×(-3)×3 = 9.',
      },
    ],
    approach: [
      'Pass 1 (left to right): store running prefix product before index i into out[i].',
      'Pass 2 (right to left): multiply out[i] by running suffix product after index i.',
    ],
    edgeCases: [
      'Works effortlessly with 0, multiple 0s, and negative numbers — no divide-by-zero risk!',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1) aux',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    a = data[1:1+n]
    out = [1] * n
    pref = 1
    for i in range(n):
        out[i] = pref
        pref *= a[i]
    suf = 1
    for i in range(n - 1, -1, -1):
        out[i] *= suf
        suf *= a[i]
    print(" ".join(map(str, out)))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n), out(n, 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long pref = 1;
    for (int i = 0; i < n; i++) { out[i] = pref; pref *= a[i]; }
    long long suf = 1;
    for (int i = n - 1; i >= 0; i--) { out[i] *= suf; suf *= a[i]; }
    for (int i = 0; i < n; i++)
        cout << out[i] << (i + 1 == n ? "\\n" : " ");
    return 0;
}`,
  },
  {
    id: 'tag-longest-unique-substring',
    category: 'tag',
    title: 'Longest Substring Without Repeating Chars',
    subtitle: 'Sliding window length of longest all-unique substring',
    season: 'TCS TAG / Digital',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS Digital / Prime • LeetCode & GfG • Digital / Prime',
    verificationNote: 'Reported across TCS Digital/Prime sliding-window guides (matches DSA Sheet #42).',
    sourceName: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    difficulty: 'Medium',
    topic: ['Strings', 'Sliding Window'],
    roleOrTrack: 'Digital / Prime',
    description:
      'Given a string S, find the length of the longest contiguous substring that contains no repeating characters.',
    inputFormat: 'Single string S.',
    outputFormat: 'Single integer: maximum unique substring length.',
    constraints: '0 <= |S| <= 10^5',
    samples: [
      {
        input: 'abcabcbb',
        output: '3',
        explanation: 'Longest unique substrings are "abc", "bca", "cab" — length 3.',
      },
      {
        input: 'bbbbb',
        output: '1',
        explanation: 'Only a single "b" has all unique characters.',
      },
    ],
    approach: [
      'Maintain a map `last` storing the most recent index of each character.',
      'Expand right pointer r; if S[r] appeared inside current window (>= left), jump left = last[S[r]] + 1.',
      'Track max(best, r - left + 1).',
    ],
    edgeCases: [
      'Remember to check `last[ch] >= left` so old characters before `left` never move `left` backward!',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(min(N, alphabet))',
    pythonCode: `import sys

def solve():
    s = sys.stdin.read().strip()
    last = {}
    left = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = r
        best = max(best, r - left + 1)
    print(best)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    if (!(cin >> s)) { cout << 0 << "\\n"; return 0; }
    vector<int> last(256, -1);
    int left = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= left) left = last[c] + 1;
        last[c] = r;
        best = max(best, r - left + 1);
    }
    cout << best << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-coin-change-min',
    category: 'tag',
    title: 'Minimum Coins to Make Amount',
    subtitle: 'Classic unbounded knapsack DP (return -1 if impossible)',
    season: 'TCS TAG / Prime',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Prime',
    whereBadge: 'TCS Digital / Prime • GeeksforGeeks • Prime',
    verificationNote: 'Common DP pattern in TCS Digital/Prime coding guides.',
    sourceName: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/coin-change/',
    difficulty: 'Hard',
    topic: ['DP'],
    roleOrTrack: 'Prime',
    description:
      'Given N coin denominations (infinite supply of each) and a target amount A, compute the minimum number of coins required to make exactly A. If it is impossible, output -1.',
    inputFormat: 'Line 1: N and target amount A\nLine 2: N space-separated coin values',
    outputFormat: 'Single integer: minimum coins required, or -1.',
    constraints: '1 <= N <= 50, 0 <= A <= 10^4, 1 <= coin <= 10^5',
    samples: [
      {
        input: '3 11\n1 2 5',
        output: '3',
        explanation: '11 = 5 + 5 + 1 uses 3 coins (minimum possible).',
      },
      {
        input: '1 3\n2',
        output: '-1',
        explanation: 'Amount 3 cannot be formed using only coin 2.',
      },
    ],
    approach: [
      'Greedy fails on general denominations (e.g., coins [1, 3, 4], target 6 → greedy picks 4+1+1=3 instead of 3+3=2).',
      'Use 1D bottom-up DP: dp[0] = 0, dp[x] = min(dp[x], 1 + dp[x - c]) for each coin c <= x.',
    ],
    edgeCases: [
      'Amount A = 0 requires 0 coins.',
      'Return -1 if dp[A] remains INF.',
    ],
    timeComplexity: 'O(N · A)',
    spaceComplexity: 'O(A)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n, amount = data[0], data[1]
    coins = data[2:2+n]
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for c in coins:
        for x in range(c, amount + 1):
            if dp[x - c] + 1 < dp[x]:
                dp[x] = dp[x - c] + 1
    print(-1 if dp[amount] == INF else dp[amount])

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, amount;
    if (!(cin >> n >> amount)) return 0;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int c : coins)
        for (int x = c; x <= amount; x++)
            dp[x] = min(dp[x], dp[x - c] + 1);
    cout << (dp[amount] == INF ? -1 : dp[amount]) << "\\n";
    return 0;
}`,
  },
  {
    id: 'tag-unique-paths-grid',
    category: 'tag',
    title: 'Unique Paths in a Grid',
    subtitle: 'Count paths from top-left to bottom-right moving right or down',
    season: 'TCS TAG / Prime',
    year: '2024–2026',
    round: 'TCS iON Proctored',
    zone: 'Digital / Prime',
    whereBadge: 'TCS Digital / Prime • LeetCode & GfG • Digital / Prime',
    verificationNote: 'Common 2D DP grid path problem in TCS Digital/Prime prep.',
    sourceName: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/unique-paths/',
    difficulty: 'Medium',
    topic: ['DP', 'Matrix'],
    roleOrTrack: 'Digital / Prime',
    description:
      'A robot starts at cell (0, 0) of an R × C grid and can only move Right or Down. Compute the total number of distinct paths to reach the bottom-right corner (R - 1, C - 1).',
    inputFormat: 'Single line with two space-separated integers R and C.',
    outputFormat: 'Single integer: total number of unique paths.',
    constraints: '1 <= R, C <= 30 (fits in 64-bit)',
    samples: [
      {
        input: '3 7',
        output: '28',
        explanation: 'Total moves = (3-1)+(7-1) = 8, choose 2 downs: C(8, 2) = 28.',
      },
      {
        input: '3 3',
        output: '6',
        explanation: 'C(4, 2) = 6 distinct paths.',
      },
    ],
    approach: [
      '1D DP: initialize dp = [1] * C; for each row i = 1..R-1, update dp[j] += dp[j - 1] for j = 1..C-1.',
      'Or compute combinatorics C(R + C - 2, min(R - 1, C - 1)) in O(min(R, C)).',
    ],
    edgeCases: [
      'When R=1 or C=1, there is exactly 1 valid path.',
      'Use 64-bit integer in C++ for larger grids.',
    ],
    timeComplexity: 'O(R·C)',
    spaceComplexity: 'O(C)',
    pythonCode: `import sys

def solve():
    parts = sys.stdin.read().split()
    if len(parts) < 2:
        return
    r, c = int(parts[0]), int(parts[1])
    dp = [1] * c
    for _ in range(1, r):
        for j in range(1, c):
            dp[j] += dp[j - 1]
    print(dp[-1])

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int r, c;
    if (!(cin >> r >> c)) return 0;
    vector<long long> dp(c, 1);
    for (int i = 1; i < r; i++)
        for (int j = 1; j < c; j++)
            dp[j] += dp[j - 1];
    cout << dp[c - 1] << "\\n";
    return 0;
}`,
  },
];
