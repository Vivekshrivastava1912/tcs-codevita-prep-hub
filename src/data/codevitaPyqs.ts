import { PyqProblem } from '../types';

export const CODEVITA_PYQS: PyqProblem[] = [
  {
    id: 'cv-sais-mini-project',
    category: 'codevita',
    title: "Sai's Mini Project (Bank Operations)",
    subtitle: 'Stateful transaction ledger with abort, commit & rollback',
    season: 'Season 12',
    year: '2024',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Zone 1 / Zone 2',
    whereBadge: 'Season 12 • Nov 2024 • Round 1 (Zone 1/2)',
    verificationNote: 'Community-documented from TCS CodeVita Season 12 Round 1 (also referenced as Bank Operations).',
    difficulty: 'Medium',
    topic: ['Simulation', 'State Machine'],
    description:
      'Simulate a banking ledger starting from an initial integer balance. You receive N sequential commands supporting reads, credits, debits, aborting an uncommitted transaction by its 1-based index, committing the current state permanently, and rolling back to a previous commit snapshot.',
    rules: [
      'credit X: Adds X to the active balance and logs transaction #t (1-indexed among credit/debit ops).',
      'debit X: Subtracts X from the active balance and logs transaction #t.',
      'abort K: Undoes the K-th credit/debit transaction ONLY if it occurred after the latest commit (and wasn’t already aborted).',
      'commit: Permanently saves current balance as a new commit snapshot #c (1-indexed). Previous uncommitted ops can no longer be aborted.',
      'rollback K: Restores the balance to the snapshot recorded at commit #K and discards uncommitted changes after it.',
      'read: Prints the current balance on a new line.',
    ],
    inputFormat: 'Line 1: Initial balance (integer)\nLine 2: Integer N (number of operations)\nNext N lines: Operation strings',
    outputFormat: 'Print the current balance on a new line for each read command.',
    constraints: '0 <= initialBalance <= 10^9, 1 <= N <= 1000',
    samples: [
      {
        input: '100\n7\ncredit 50\ndebit 20\nread\nabort 2\nread\ncommit\nread',
        output: '130\n150\n150',
        explanation: 'Start 100 → +50 (tx1=150) → -20 (tx2=130) → read 130 → abort tx2 reverts -20 giving 150 → read 150 → commit saves snapshot 150 → read 150.',
      },
    ],
    approach: [
      'Track current balance, a list of uncommitted transactions (each storing index, delta, and aborted flag), and a list of commit snapshots.',
      'Use a global 1-based counter strictly for credit/debit operations so abort K looks up the exact operation ID.',
      'On commit, append current balance to snapshots and clear the uncommitted list (so prior operations cannot be aborted).',
      'On rollback K, set balance = snapshots[K - 1] and discard uncommitted ops.',
    ],
    edgeCases: [
      'Aborting an already committed transaction must be ignored.',
      'Aborting the same transaction twice must NOT double-undo it.',
      'Read commands do not increment the credit/debit transaction index.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys

def solve():
    data = sys.stdin.read().splitlines()
    if not data:
        return
    balance = int(data[0].strip())
    n = int(data[1].strip())
    uncommitted = {}   # tx_id -> delta (cleared on commit)
    commits = []       # commit snapshots (1-indexed via commits[k-1])
    tx_id = 0
    out = []

    for i in range(2, 2 + n):
        parts = data[i].strip().split()
        cmd = parts[0]
        if cmd == 'read':
            out.append(str(balance))
        elif cmd == 'credit':
            amt = int(parts[1])
            tx_id += 1
            balance += amt
            uncommitted[tx_id] = amt
        elif cmd == 'debit':
            amt = int(parts[1])
            tx_id += 1
            balance -= amt
            uncommitted[tx_id] = -amt
        elif cmd == 'abort':
            k = int(parts[1])
            if k in uncommitted:
                balance -= uncommitted.pop(k)
        elif cmd == 'commit':
            commits.append(balance)
            uncommitted.clear()
        elif cmd == 'rollback':
            k = int(parts[1])
            if 1 <= k <= len(commits):
                balance = commits[k - 1]
                uncommitted.clear()

    sys.stdout.write("\\n".join(out) + ("\\n" if out else ""))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long balance;
    int n;
    if (!(cin >> balance >> n)) return 0;

    unordered_map<int, long long> uncommitted;
    vector<long long> commits;
    int txId = 0;

    for (int i = 0; i < n; i++) {
        string cmd;
        cin >> cmd;
        if (cmd == "read") {
            cout << balance << "\\n";
        } else if (cmd == "credit") {
            long long amt; cin >> amt;
            balance += amt;
            uncommitted[++txId] = amt;
        } else if (cmd == "debit") {
            long long amt; cin >> amt;
            balance -= amt;
            uncommitted[++txId] = -amt;
        } else if (cmd == "abort") {
            int k; cin >> k;
            auto it = uncommitted.find(k);
            if (it != uncommitted.end()) {
                balance -= it->second;
                uncommitted.erase(it);
            }
        } else if (cmd == "commit") {
            commits.push_back(balance);
            uncommitted.clear();
        } else if (cmd == "rollback") {
            int k; cin >> k;
            if (k >= 1 && k <= (int)commits.size()) {
                balance = commits[k - 1];
                uncommitted.clear();
            }
        }
    }
    return 0;
}`,
  },
  {
    id: 'cv-desert-queen',
    category: 'codevita',
    title: 'Desert Queen',
    subtitle: 'Minimum water shortest path across desert & train tracks',
    season: 'Season 12',
    year: '2024',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Zone 2',
    whereBadge: 'Season 12 • Nov 2024 • Round 1 (Zone 2)',
    verificationNote: 'Community-documented from TCS CodeVita Season 12 Round 1 Zone 2.',
    difficulty: 'Hard',
    topic: ['Graphs', 'Dijkstra / 0-1 BFS', 'Grid'],
    description:
      'Navigate an N×N grid representing the Thar Desert from Start (S) to End (E). Cells can be Mountains (M, impassable), Desert (D), or Train Tracks (T). Moving between two adjacent Train Track cells costs 0 units of water; stepping into any other walkable cell (D, E, or boarding T from non-T) costs 1 unit of water. Find the minimum water required to reach E.',
    rules: [
      'Moves allowed: Up, Down, Left, Right (4-directional).',
      'Cannot enter Mountain (M) cells.',
      'Edge weight = 0 iff current cell is T and next cell is T.',
      'All other valid moves cost 1 unit of water.',
    ],
    inputFormat: 'Line 1: Integer N (grid size)\nNext N lines: N space-separated characters (S, E, M, D, T)',
    outputFormat: 'Single integer: minimum water units required to reach E (or -1 if unreachable).',
    constraints: '2 <= N <= 100',
    samples: [
      {
        input: '4\nS T T D\nM M T M\nD D T T\nD M M E',
        output: '2',
        explanation: 'Path: S→T (cost 1) → T (0) → T (0) → T (0) → T (0) → E (1). Total = 2 water units!',
      },
    ],
    approach: [
      'Since every edge has weight strictly 0 or 1, use 0-1 BFS with a deque (faster and simpler than Dijkstra!).',
      'Push 0-cost transitions (T → T) to the front of the deque and 1-cost transitions to the back.',
      'Maintain dist[r][c] initialized to INF; relax neighbors cleanly and return dist[end].',
    ],
    edgeCases: [
      'Moving from S → T costs 1 (not 0), because S is the starting point, not a track cell.',
      'Always use 0-1 BFS or Dijkstra — plain BFS gives wrong answers when 0-cost tracks exist.',
      'Double-check trailing spaces when reading grid tokens.',
    ],
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(N²)',
    pythonCode: `import sys
from collections import deque

def solve():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    n = int(tokens[0])
    grid = [tokens[1 + i*n : 1 + (i+1)*n] for i in range(n)]
    start = end = None
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 'S':
                start = (r, c)
            elif grid[r][c] == 'E':
                end = (r, c)

    INF = 10**9
    dist = [[INF]*n for _ in range(n)]
    dist[start[0]][start[1]] = 0
    dq = deque([start])

    while dq:
        r, c = dq.popleft()
        if (r, c) == end:
            print(dist[r][c])
            return
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] != 'M':
                cost = 0 if (grid[r][c] == 'T' and grid[nr][nc] == 'T') else 1
                if dist[r][c] + cost < dist[nr][nc]:
                    dist[nr][nc] = dist[r][c] + cost
                    if cost == 0:
                        dq.appendleft((nr, nc))
                    else:
                        dq.append((nr, nc))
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
    vector<vector<char>> grid(n, vector<char>(n));
    pair<int,int> st, en;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            cin >> grid[r][c];
            if (grid[r][c] == 'S') st = {r, c};
            if (grid[r][c] == 'E') en = {r, c};
        }
    }

    const int INF = 1e9;
    vector<vector<int>> dist(n, vector<int>(n, INF));
    deque<pair<int,int>> dq;
    dist[st.first][st.second] = 0;
    dq.push_front(st);

    int dr[] = {1, -1, 0, 0};
    int dc[] = {0, 0, 1, -1};

    while (!dq.empty()) {
        auto [r, c] = dq.front(); dq.pop_front();
        if (r == en.first && c == en.second) {
            cout << dist[r][c] << "\\n";
            return 0;
        }
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] != 'M') {
                int w = (grid[r][c] == 'T' && grid[nr][nc] == 'T') ? 0 : 1;
                if (dist[r][c] + w < dist[nr][nc]) {
                    dist[nr][nc] = dist[r][c] + w;
                    if (w == 0) dq.push_front({nr, nc});
                    else dq.push_back({nr, nc});
                }
            }
        }
    }
    cout << -1 << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-x-from-y',
    category: 'codevita',
    title: 'X From Y (Form the String)',
    subtitle: 'Build target string X from forward/reversed substrings of Y',
    season: 'Season 12',
    year: '2024',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Zone 1 / Zone 2',
    whereBadge: 'Season 12 • Nov 2024 • Round 1 (Zone 1/2)',
    verificationNote: 'Community-documented from TCS CodeVita Season 12 Round 1.',
    difficulty: 'Hard',
    topic: ['DP', 'Strings'],
    description:
      'Given target string X, source string Y, and costs S (per substring taken from Y) and R (per substring taken from reversed Y), construct X by concatenating contiguous substrings of Y or reverse(Y). First minimize the String Factor = (forward_pieces × S) + (reversed_pieces × R); if impossible, print "Impossible".',
    rules: [
      'A piece can be any non-empty contiguous substring of Y (cost S) or reverse(Y) (cost R).',
      'Goal: cover X[0..len(X)-1] completely with minimum total cost (some variants first minimize piece count then factor; adjust tuple comparator accordingly).',
      'If any character of X cannot be matched in Y, output "Impossible".',
    ],
    inputFormat: 'Line 1: String X\nLine 2: String Y\nLine 3: Two space-separated integers S and R',
    outputFormat: 'Single integer representing minimum String Factor, or "Impossible".',
    constraints: '1 <= |X|, |Y| <= 1000, 1 <= S, R <= 1000',
    samples: [
      {
        input: 'nithya\nyahint\n2 3',
        output: '9',
        explanation: 'Optimal split: "ni" from rev(Y)="tnihay" (cost 3) + "t" from Y (2) + "h" from Y (2) + "ya" from Y="yahint" (2) = 9 (cheaper than taking all 6 single chars = 12).',
      },
    ],
    approach: [
      'Precompute revY = reverse(Y). Build DP array dp[i] = minimum cost to build prefix X[0..i).',
      'For each start index i, expand j forward while X[i..j] is a substring of Y (update dp[j+1] with dp[i] + S) and while it is a substring of revY (update dp[j+1] with dp[i] + R).',
      'Use a Trie or suffix-substring lookup for fast O(N²) transitions.',
    ],
    edgeCases: [
      'Exact spelling & case: print "Impossible" (capital I), not "IMPOSSIBLE" or "-1" (PE/WA trap!).',
      'Single characters present in Y cover X when S/R are small; always check dp[len(X)] == INF.',
      'Re-read whether your slot minimizes cost directly or (pieces, cost) lexicographically.',
    ],
    timeComplexity: 'O(|X|²)',
    spaceComplexity: 'O(|X|)',
    pythonCode: `import sys

def solve():
    lines = sys.stdin.read().split()
    if len(lines) < 4:
        return
    x, y = lines[0], lines[1]
    s_cost, r_cost = int(lines[2]), int(lines[3])
    rev_y = y[::-1]
    n = len(x)
    INF = 10**18
    dp = [INF] * (n + 1)
    dp[0] = 0

    for i in range(n):
        if dp[i] == INF:
            continue
        can_f = True
        can_r = True
        for j in range(i, n):
            sub = x[i:j+1]
            if can_f:
                if sub in y:
                    if dp[i] + s_cost < dp[j+1]:
                        dp[j+1] = dp[i] + s_cost
                else:
                    can_f = False
            if can_r:
                if sub in rev_y:
                    if dp[i] + r_cost < dp[j+1]:
                        dp[j+1] = dp[i] + r_cost
                else:
                    can_r = False
            if not can_f and not can_r:
                break

    print("Impossible" if dp[n] == INF else dp[n])

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string x, y;
    long long sCost, rCost;
    if (!(cin >> x >> y >> sCost >> rCost)) return 0;

    string revY = y;
    reverse(revY.begin(), revY.end());
    int n = x.size();
    const long long INF = 1e18;
    vector<long long> dp(n + 1, INF);
    dp[0] = 0;

    for (int i = 0; i < n; i++) {
        if (dp[i] == INF) continue;
        bool canF = true, canR = true;
        for (int j = i; j < n; j++) {
            string sub = x.substr(i, j - i + 1);
            if (canF) {
                if (y.find(sub) != string::npos)
                    dp[j + 1] = min(dp[j + 1], dp[i] + sCost);
                else canF = false;
            }
            if (canR) {
                if (revY.find(sub) != string::npos)
                    dp[j + 1] = min(dp[j + 1], dp[i] + rCost);
                else canR = false;
            }
            if (!canF && !canR) break;
        }
    }
    if (dp[n] >= INF) cout << "Impossible\\n";
    else cout << dp[n] << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-zero-count',
    category: 'codevita',
    title: 'Zero Count',
    subtitle: 'Minimize longest contiguous block of zeros in a binary string',
    season: 'Season 11',
    year: '2023–24',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Zone 1 / Zone 2',
    whereBadge: 'Season 11 • 2023–24 • Round 1',
    verificationNote: 'Verified CodeVita Season 11 Pre-Qualifier problem.',
    difficulty: 'Easy',
    topic: ['Greedy', 'Math'],
    description:
      'You are given a binary string of total length L containing exactly K ones and (L - K) zeros. You may arrange the ones and zeros in any order. Find the minimum possible length of the longest contiguous block of zeros.',
    inputFormat: 'Single line with two space-separated integers L and K.',
    outputFormat: 'Single integer: minimum length of the longest consecutive block of zeros.',
    constraints: '0 <= K <= L <= 10^9',
    samples: [
      {
        input: '3 1',
        output: '1',
        explanation: 'Best placement: "010" → longest consecutive zero block is length 1.',
      },
      {
        input: '3 3',
        output: '0',
        explanation: 'All ones ("111") → 0 zeros remain.',
      },
    ],
    approach: [
      'K ones split the string into exactly (K + 1) gaps where zeros can sit.',
      'To minimize the largest gap, distribute Z = L - K zeros evenly across G = K + 1 slots.',
      'By Pigeonhole Principle, the answer is simply ceil(Z / G) = (Z + G - 1) // G (with Z = 0 → 0).',
    ],
    edgeCases: [
      'K == 0: answer is L (all zeros, 1 gap). Formula handles it automatically since G = 1.',
      'K == L: answer is 0 (no zeros).',
      'Use 64-bit integers in C++ if L approaches 10^18.',
    ],
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    parts = sys.stdin.read().split()
    if len(parts) < 2:
        return
    L, K = int(parts[0]), int(parts[1])
    zeros = L - K
    if zeros == 0:
        print(0)
        return
    gaps = K + 1
    print((zeros + gaps - 1) // gaps)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long L, K;
    if (!(cin >> L >> K)) return 0;
    long long zeros = L - K;
    if (zeros == 0) {
        cout << 0 << "\\n";
        return 0;
    }
    long long gaps = K + 1;
    cout << (zeros + gaps - 1) / gaps << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-consecutive-prime-sum',
    category: 'codevita',
    title: 'Consecutive Prime Sum',
    subtitle: 'Count primes <= N expressible as prefix sum of primes from 2',
    season: 'Season 9 / 10',
    year: '2020–2022',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 9 (2020) • Reused Season 10 • Round 1',
    verificationNote: 'Classic frequently cited CodeVita Round 1 problem.',
    difficulty: 'Easy',
    topic: ['Number Theory', 'Sieve'],
    description:
      'Some prime numbers can be expressed as a sum of consecutive prime numbers starting from 2 (e.g., 5 = 2 + 3, 17 = 2 + 3 + 5 + 7, 41 = 2 + 3 + 5 + 7 + 11 + 13). Given an integer N, find how many such prime numbers satisfy 3 <= P <= N (excluding 2 itself, since it needs at least two primes).',
    inputFormat: 'Single integer N.',
    outputFormat: 'Single integer count of valid prime sums <= N.',
    constraints: '2 < N <= 12,000,000',
    samples: [
      {
        input: '20',
        output: '2',
        explanation: 'Prefix sums of primes from 2: 2 (single), 5 (prime!), 10 (no), 17 (prime!), 28 (>20). Count = 2.',
      },
      {
        input: '45',
        output: '3',
        explanation: 'Valid sums <= 45 are 5, 17, and 41 → count = 3.',
      },
    ],
    approach: [
      'Run Sieve of Eratosthenes up to N to mark all prime numbers in O(N log log N).',
      'Keep a running sum starting with s = 2 and add subsequent primes p = 3, 5, 7... while s <= N.',
      'Whenever s is prime, increment count. Stop immediately when s exceeds N.',
    ],
    edgeCases: [
      'Do NOT count 2 itself (only sums of 2 or more consecutive primes starting from 2).',
      'For large N (up to 1.2e7), use a compact boolean sieve or segmented/bytearray sieve in Python to stay within MLE/TLE.',
    ],
    timeComplexity: 'O(N log log N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    if n < 5:
        print(0)
        return
    sieve = bytearray([1]) * (n + 1)
    sieve[0] = sieve[1] = 0
    limit = int(n ** 0.5)
    for i in range(2, limit + 1):
        if sieve[i]:
            sieve[i*i : n+1 : i] = b'\\x00' * (((n - i*i) // i) + 1)

    running = 2
    count = 0
    for p in range(3, n + 1):
        if sieve[p]:
            running += p
            if running > n:
                break
            if sieve[running]:
                count += 1
    print(count)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n) || n < 5) {
        cout << 0 << "\\n";
        return 0;
    }
    vector<bool> isPrime(n + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j <= n; j += i)
                isPrime[j] = false;
        }
    }
    long long running = 2;
    int count = 0;
    for (int p = 3; p <= n; p++) {
        if (isPrime[p]) {
            running += p;
            if (running > n) break;
            if (isPrime[(int)running]) count++;
        }
    }
    cout << count << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-string-pair',
    category: 'codevita',
    title: 'String Pair',
    subtitle: 'Convert numbers to English words, count vowels D, count pairs summing to D',
    season: 'Season 9',
    year: '2020',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Zone 1 / Zone 2',
    whereBadge: 'Season 9 • 2020 • Round 1',
    verificationNote: 'Verified classic TCS CodeVita Season 9 Round 1 problem.',
    difficulty: 'Easy',
    topic: ['Strings', 'HashMap', 'Simulation'],
    description:
      'Given N integers (each in 1..100), convert each integer to its English word (e.g., 4 → "four", 100 → "hundred") and sum the count of vowels (a, e, i, o, u) across all words to obtain D. Then count how many unordered pairs (i < j) in the array have arr[i] + arr[j] == D. Output the pair count in lowercase English words (or "greater 100" if > 100).',
    inputFormat: 'Line 1: Integer N\nLine 2: N space-separated integers (1..100)',
    outputFormat: 'Lowercase English word representing pair count (e.g., "zero", "one", ..., "hundred", or "greater 100").',
    constraints: '1 <= N <= 100, 1 <= arr[i] <= 100',
    samples: [
      {
        input: '5\n1 2 3 4 5',
        output: 'one',
        explanation: 'Vowels: one(2) + two(1) + three(2) + four(2) + five(2) = 9. Pairs summing to 9: (4,5) → 1 → "one".',
      },
      {
        input: '3\n7 4 2',
        output: 'zero',
        explanation: 'Vowels: seven(2) + four(2) + two(1) = 5. No pair sums to 5 → "zero".',
      },
    ],
    approach: [
      'Build a clean number-to-word helper for 0..100 ("zero", "one".."nineteen", tens "twenty".."ninety", "hundred").',
      'Sum vowel counts across all N words to get target D.',
      'Use a frequency map to count unordered pairs (i < j) with sum D in O(N).',
    ],
    edgeCases: [
      'Count "100" as "hundred" (2 vowels: u, e) — check exact CodeVita wording ("hundred" not "one hundred").',
      'Note duplicates: two elements both equal to D/2 contribute c*(c-1)/2 pairs.',
      'Output must be lowercase with no trailing spaces.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys
from collections import Counter

ONES = ["zero","one","two","three","four","five","six","seven","eight","nine",
        "ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen",
        "seventeen","eighteen","nineteen"]
TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"]

def num_to_words(x):
    if x == 100:
        return "hundred"
    if x < 20:
        return ONES[x]
    return TENS[x // 10] + ("" if x % 10 == 0 else ONES[x % 10])

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    arr = list(map(int, data[1:1+n]))
    vowels = set("aeiou")
    D = sum(ch in vowels for x in arr for ch in num_to_words(x))

    freq = Counter()
    pairs = 0
    for x in arr:
        pairs += freq[D - x]
        freq[x] += 1

    print("greater 100" if pairs > 100 else num_to_words(pairs))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

string toWord(int x) {
    static vector<string> ones = {"zero","one","two","three","four","five","six","seven","eight","nine",
        "ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"};
    static vector<string> tens = {"","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"};
    if (x == 100) return "hundred";
    if (x < 20) return ones[x];
    return tens[x / 10] + (x % 10 ? ones[x % 10] : "");
}

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr(n);
    int D = 0;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        for (char c : toWord(arr[i]))
            if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') D++;
    }
    unordered_map<int, long long> freq;
    long long pairs = 0;
    for (int x : arr) {
        pairs += freq[D - x];
        freq[x]++;
    }
    if (pairs > 100) cout << "greater 100\\n";
    else cout << toWord((int)pairs) << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-minimum-gifts',
    category: 'codevita',
    title: 'Minimum Gifts',
    subtitle: 'Distribute minimum gifts based on neighbor rank comparisons',
    season: 'Season 9 / 10',
    year: '2020–2022',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 9 (2020) • Reused Season 10 • Round 1',
    verificationNote: 'Classic CodeVita greedy problem (equivalent to LeetCode Candy).',
    difficulty: 'Easy',
    topic: ['Greedy', 'Arrays'],
    description:
      'A company distributes gifts to N employees sitting in a line with given ranks. Every employee must get at least 1 gift. An employee with a strictly higher rank than an immediate neighbor must receive more gifts than that neighbor. Find the minimum total number of gifts required.',
    inputFormat: 'Line 1: Test cases T\nFor each test case:\n- Line 1: Integer N\n- Line 2: N space-separated ranks',
    outputFormat: 'Print minimum total gifts for each test case on a new line.',
    constraints: '1 <= T <= 10, 1 <= N <= 10^5, 1 <= rank <= 10^9',
    samples: [
      {
        input: '2\n5\n1 2 1 5 2\n2\n1 2',
        output: '7\n3',
        explanation: 'Case 1: gifts = [1, 2, 1, 2, 1] → sum 7. Case 2: [1, 2] → sum 3.',
      },
    ],
    approach: [
      'Initialize gifts = [1] * N.',
      'Left-to-right pass: if rank[i] > rank[i-1], set gifts[i] = gifts[i-1] + 1.',
      'Right-to-left pass: if rank[i] > rank[i+1], set gifts[i] = max(gifts[i], gifts[i+1] + 1).',
      'Sum gifts using a 64-bit integer.',
    ],
    edgeCases: [
      'Equal adjacent ranks do NOT require equal gifts (only strictly higher rank needs strictly more gifts).',
      'Use 64-bit integer (long long in C++) for sum because strictly increasing N=10^5 needs ~5e9 gifts!',
    ],
    timeComplexity: 'O(N) per test case',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    idx = 0
    t = data[idx]; idx += 1
    out = []
    for _ in range(t):
        n = data[idx]; idx += 1
        r = data[idx:idx+n]; idx += n
        g = [1] * n
        for i in range(1, n):
            if r[i] > r[i - 1]:
                g[i] = g[i - 1] + 1
        for i in range(n - 2, -1, -1):
            if r[i] > r[i + 1] and g[i] <= g[i + 1]:
                g[i] = g[i + 1] + 1
        out.append(str(sum(g)))
    print("\\n".join(out))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        int n; cin >> n;
        vector<long long> r(n), g(n, 1);
        for (int i = 0; i < n; i++) cin >> r[i];
        for (int i = 1; i < n; i++)
            if (r[i] > r[i - 1]) g[i] = g[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--)
            if (r[i] > r[i + 1]) g[i] = max(g[i], g[i + 1] + 1);
        long long total = 0;
        for (long long x : g) total += x;
        cout << total << "\\n";
    }
    return 0;
}`,
  },
  {
    id: 'cv-prime-time-again',
    category: 'codevita',
    title: 'Prime Time Again',
    subtitle: 'Equivalent hours across P equal parts of a D-hour day are all prime',
    season: 'Season 9 / 10',
    year: '2020–2022',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 9 (2020) • Reused Season 10 • Round 1',
    verificationNote: 'Verified CodeVita Pre-Qualifier problem.',
    difficulty: 'Easy',
    topic: ['Number Theory', 'Math'],
    description:
      'A planet has D hours in a day, divided into P equal parts (D divisible by P), each of length H = D / P hours. An instance is called "Prime Time" if for an hour offset t in [2, H], all equivalent hours t, t+H, t+2H, ..., t+(P-1)H are prime numbers. Count all such instances.',
    inputFormat: 'Single line with two space-separated integers D and P.',
    outputFormat: 'Single integer count of valid Prime Time instances.',
    constraints: '10 <= D <= 500, 2 <= P <= 50, D % P == 0',
    samples: [
      {
        input: '24 2',
        output: '3',
        explanation: 'H = 12. Valid pairs (t, t+12) both prime: (5,17), (7,19), (11,23) → count = 3.',
      },
      {
        input: '36 3',
        output: '2',
        explanation: 'H = 12. Valid triples (t, t+12, t+24) all prime: (5,17,29) and (7,19,31) → count = 2.',
      },
    ],
    approach: [
      'Compute H = D // P and precompute primality for 0..D.',
      'For each t from 2 to H, check if all t + k*H (for k = 0..P-1) are prime.',
      'Increment count when every part is prime.',
    ],
    edgeCases: [
      'Start t from 2 (1 is not prime). Note that (2, 14) fails since 14 is composite.',
      'If P == 1, handle naturally (just counts primes up to D).',
    ],
    timeComplexity: 'O(D log log D + D)',
    spaceComplexity: 'O(D)',
    pythonCode: `import sys

def solve():
    parts = sys.stdin.read().split()
    if len(parts) < 2:
        return
    D, P = int(parts[0]), int(parts[1])
    H = D // P
    is_prime = [True] * (D + 1)
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(D**0.5) + 1):
        if is_prime[i]:
            for j in range(i*i, D + 1, i):
                is_prime[j] = False

    count = 0
    for t in range(2, H + 1):
        if all(is_prime[t + k * H] for k in range(P)):
            count += 1
    print(count)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int D, P;
    if (!(cin >> D >> P)) return 0;
    int H = D / P;
    vector<bool> isPrime(D + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int i = 2; i * i <= D; i++)
        if (isPrime[i])
            for (int j = i * i; j <= D; j += i)
                isPrime[j] = false;

    int count = 0;
    for (int t = 2; t <= H; t++) {
        bool ok = true;
        for (int k = 0; k < P; k++) {
            if (!isPrime[t + k * H]) { ok = false; break; }
        }
        if (ok) count++;
    }
    cout << count << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-elections',
    category: 'codevita',
    title: 'Elections',
    subtitle: 'Queue voter simulation with competing left/right influence waves',
    season: 'Season 9',
    year: '2020',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Zone 1',
    whereBadge: 'Season 9 • 2020 • Round 1 (Zone 1)',
    verificationNote: 'Verified CodeVita Season 9 problem (LeetCode Push Dominoes equivalent!).',
    difficulty: 'Medium',
    topic: ['Simulation', 'Two Pointers'],
    description:
      'A queue of N voters contains A-supporters ("A"), B-supporters ("B"), and neutral voters ("-"). Simultaneously every second, A-supporters move LEFT to influence the adjacent neutral voter, and B-supporters move RIGHT. If A and B reach a neutral voter at the exact same second, it stays neutral. Output the winner ("A", "B", or "Coalition government").',
    inputFormat: 'Line 1: Integer N\nLine 2: String of length N containing A, B, -',
    outputFormat: 'Print "A", "B", or "Coalition government".',
    constraints: '1 <= N <= 10^5',
    samples: [
      {
        input: '14\n--AB--AB---A--',
        output: 'A',
        explanation: 'Index 0,1,2→A, 3,4→B, 5,6→A, 7,8→B, 9→tie, 10,11→A, 12,13→neutral (A only moves left!). Final tally: A = 7, B = 4 → Winner: A.',
      },
    ],
    approach: [
      'Compute distA[i]: distance to the nearest "A" to the RIGHT of i (since A moves left!).',
      'Compute distB[i]: distance to the nearest "B" to the LEFT of i (since B moves right!).',
      'For each neutral "-": if distA[i] < distB[i] give to A; if distB[i] < distA[i] give to B; ties remain neutral.',
    ],
    edgeCases: [
      'Watch direction carefully: A moves LEFT, B moves RIGHT — reversing this is the #1 bug!',
      'Exact tie text: "Coalition government" (capital C, lowercase g).',
      'Don’t forget to count pre-existing A and B voters, not only converted neutral ones!',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys

def solve():
    data = sys.stdin.read().split()
    if len(data) < 2:
        return
    n = int(data[0])
    s = data[1]
    INF = 10**9
    distA = [INF] * n  # nearest A to the right
    distB = [INF] * n  # nearest B to the left

    # B moves right -> scan left to right
    lastB = -INF
    for i in range(n):
        if s[i] == 'B':
            lastB = i
            distB[i] = 0
        elif s[i] == 'A':
            lastB = -INF
        elif lastB != -INF:
            distB[i] = i - lastB

    # A moves left -> scan right to left
    lastA = INF
    for i in range(n - 1, -1, -1):
        if s[i] == 'A':
            lastA = i
            distA[i] = 0
        elif s[i] == 'B':
            lastA = INF
        elif lastA != INF:
            distA[i] = lastA - i

    cntA = cntB = 0
    for i in range(n):
        if distA[i] < distB[i]:
            cntA += 1
        elif distB[i] < distA[i]:
            cntB += 1

    if cntA > cntB:
        print("A")
    elif cntB > cntA:
        print("B")
    else:
        print("Coalition government")

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; string s;
    if (!(cin >> n >> s)) return 0;
    const int INF = 1e9;
    vector<int> distA(n, INF), distB(n, INF);

    int lastB = -INF;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'B') { lastB = i; distB[i] = 0; }
        else if (s[i] == 'A') lastB = -INF;
        else if (lastB != -INF) distB[i] = i - lastB;
    }

    int lastA = INF;
    for (int i = n - 1; i >= 0; i--) {
        if (s[i] == 'A') { lastA = i; distA[i] = 0; }
        else if (s[i] == 'B') lastA = INF;
        else if (lastA != INF) distA[i] = lastA - i;
    }

    int cntA = 0, cntB = 0;
    for (int i = 0; i < n; i++) {
        if (distA[i] < distB[i]) cntA++;
        else if (distB[i] < distA[i]) cntB++;
    }
    if (cntA > cntB) cout << "A\\n";
    else if (cntB > cntA) cout << "B\\n";
    else cout << "Coalition government\\n";
    return 0;
}`,
  },
  {
    id: 'cv-constellation',
    category: 'codevita',
    title: 'Constellation',
    subtitle: 'Decode 3×3 ASCII star vowel patterns separated by #',
    season: 'Season 9 / 10',
    year: '2020–2022',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 9 (2020) • Reused Season 10 • Round 1',
    verificationNote: 'Verified CodeVita Round 1 pattern-parsing problem.',
    difficulty: 'Easy',
    topic: ['Grid', 'Strings', 'Pattern Matching'],
    description:
      'Given a 3 × N matrix of ".", "*", and "#", decode all embedded 3×3 vowel constellations (A, E, I, O, U) and galaxy boundary columns ("#"). Empty "." columns separate letters and should be skipped.',
    rules: [
      'A: row0=".*.", row1="***", row2="*.*"',
      'E: row0="***", row1="***", row2="***"',
      'I: row0="***", row1=".*.", row2="***"',
      'O: row0="***", row1="*.*", row2="***"',
      'U: row0="*.*", row1="*.*", row2="***"',
      'Galaxy separator: a column where all 3 rows are "#".',
    ],
    inputFormat: 'Line 1: Integer N (number of columns)\nNext 3 lines: N space-separated characters (or packed characters)',
    outputFormat: 'Single decoded string of vowels and # symbols.',
    constraints: '3 <= N <= 10^5',
    samples: [
      {
        input: '14\n*.*#***#***.*.\n*.*#*.*#.*.***\n***#***#****.*',
        output: 'U#O#IA',
        explanation: 'Cols 0-2 = U, col 3 = #, cols 4-6 = O, col 7 = #, cols 8-10 = I, cols 11-13 = A → "U#O#IA".',
      },
    ],
    approach: [
      'Handle both space-separated and contiguous row inputs by stripping spaces safely.',
      'Walk column pointer c from 0 to N-1:',
      'If grid[0][c]=="#", append "#" and c += 1. If all 3 rows at c are ".", skip c += 1.',
      'Otherwise extract the 3×3 signature tuple and match against the 5 vowel patterns, advancing c += 3.',
    ],
    edgeCases: [
      'Always advance c by 3 after matching a vowel, and by 1 after "#" or empty ".".',
      'Some judge variants put spaces between characters in each row; removing spaces makes parsing immune to both formats.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys

PATTERNS = {
    (".*.", "***", "*.*"): "A",
    ("***", "***", "***"): "E",
    ("***", ".*.", "***"): "I",
    ("***", "*.*", "***"): "O",
    ("*.*", "*.*", "***"): "U",
}

def solve():
    lines = [ln.strip() for ln in sys.stdin.read().splitlines() if ln.strip()]
    if len(lines) < 4:
        return
    n = int(lines[0])
    rows = [ln.replace(" ", "") for ln in lines[1:4]]
    out = []
    c = 0
    while c < n:
        if rows[0][c] == '#' and rows[1][c] == '#' and rows[2][c] == '#':
            out.append('#')
            c += 1
        elif rows[0][c] == '.' and rows[1][c] == '.' and rows[2][c] == '.':
            c += 1
        else:
            key = (rows[0][c:c+3], rows[1][c:c+3], rows[2][c:c+3])
            out.append(PATTERNS.get(key, '?'))
            c += 3
    print("".join(out))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<string> g(3, "");
    for (int r = 0; r < 3; r++) {
        string s;
        while ((int)g[r].size() < n && (cin >> s)) g[r] += s;
    }
    string out;
    for (int c = 0; c < n; ) {
        if (g[0][c] == '#' && g[1][c] == '#' && g[2][c] == '#') {
            out += '#'; c++;
        } else if (g[0][c] == '.' && g[1][c] == '.' && g[2][c] == '.') {
            c++;
        } else {
            string k = g[0].substr(c,3) + g[1].substr(c,3) + g[2].substr(c,3);
            if (k == ".*.****.*") out += 'A';
            else if (k == "*********") out += 'E';
            else if (k == "***.*.***") out += 'I';
            else if (k == "****.****") out += 'O';
            else if (k == "*.**.****") out += 'U';
            c += 3;
        }
    }
    cout << out << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-collecting-candies',
    category: 'codevita',
    title: 'Collecting Candies',
    subtitle: 'Minimum total merge time for combining candy boxes (Huffman / Optimal Merge)',
    season: 'Season 8 / 9',
    year: '2019–2020',
    round: 'MockVita / Pre-Qualifier',
    zone: 'MockVita',
    whereBadge: 'Season 8–9 • MockVita / Pre-Qualifier',
    verificationNote: 'Verified classic TCS CodeVita / MockVita greedy heap problem.',
    difficulty: 'Easy',
    topic: ['Greedy', 'Min-Heap'],
    description:
      'Krishna has N boxes of candies. He repeatedly picks any two boxes with X and Y candies, merges them into one box containing X+Y candies, taking X+Y seconds. Find the minimum total time required to merge all boxes into a single box.',
    inputFormat: 'Line 1: Test cases T\nFor each test case:\n- Integer N\n- N space-separated integers',
    outputFormat: 'Minimum total time in seconds for each test case on a new line.',
    constraints: '1 <= T <= 10, 1 <= N <= 10^5, 1 <= candies <= 10^9',
    samples: [
      {
        input: '1\n4\n1 2 3 4',
        output: '19',
        explanation: 'Merge (1,2)→3 [cost 3], boxes [3,3,4]. Merge (3,3)→6 [cost 6], boxes [4,6]. Merge (4,6)→10 [cost 10]. Total = 3+6+10 = 19.',
      },
    ],
    approach: [
      'Always merge the two smallest boxes first — classic Huffman / Optimal Merge Pattern.',
      'Push all values into a min-heap; while heap size > 1, pop two smallest a, b, add (a+b) to total, and push (a+b) back.',
    ],
    edgeCases: [
      'If N == 1, time required is 0.',
      'Use 64-bit integer in C++ to avoid overflow.',
    ],
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys, heapq

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    idx = 0
    t = data[idx]; idx += 1
    out = []
    for _ in range(t):
        n = data[idx]; idx += 1
        pq = data[idx:idx+n]; idx += n
        heapq.heapify(pq)
        total = 0
        while len(pq) > 1:
            a = heapq.heappop(pq)
            b = heapq.heappop(pq)
            s = a + b
            total += s
            heapq.heappush(pq, s)
        out.append(str(total))
    print("\\n".join(out))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        int n; cin >> n;
        priority_queue<long long, vector<long long>, greater<long long>> pq;
        for (int i = 0; i < n; i++) {
            long long x; cin >> x;
            pq.push(x);
        }
        long long total = 0;
        while (pq.size() > 1) {
            long long a = pq.top(); pq.pop();
            long long b = pq.top(); pq.pop();
            total += a + b;
            pq.push(a + b);
        }
        cout << total << "\\n";
    }
    return 0;
}`,
  },
  {
    id: 'cv-philaland-coin',
    category: 'codevita',
    title: 'Philaland Coin',
    subtitle: 'Minimum coin denominations to pay any exact price from 1 to N',
    season: 'Season 8 / 9',
    year: '2019–2020',
    round: 'MockVita 2',
    zone: 'MockVita',
    whereBadge: 'Season 8–9 • MockVita 2',
    verificationNote: 'Verified classic MockVita problem.',
    difficulty: 'Easy',
    topic: ['Math', 'Bit Manipulation'],
    description:
      'The island of Philaland wants to mint the minimum number of coin denominations such that every integer price from 1 to N can be formed using some subset of coins (each coin used at most once). Given maximum price N for T test cases, output the minimum count of denominations.',
    inputFormat: 'Line 1: Integer T\nNext T lines: Integer N (max price)',
    outputFormat: 'Print minimum denominations needed for each test case on a new line.',
    constraints: '1 <= T <= 100, 1 <= N <= 5000',
    samples: [
      {
        input: '2\n10\n5',
        output: '4\n3',
        explanation: 'For N=10, binary powers {1,2,4,8} (or {1,2,3,4}) cover all 1..10 using 4 coins. For N=5, {1,2,4} uses 3 coins.',
      },
    ],
    approach: [
      'k distinct coins can form at most 2^k - 1 positive sums (or sum of powers of 2: 1+2+...+2^(k-1) = 2^k - 1).',
      'Therefore minimum k satisfies 2^k - 1 >= N, which is simply the bit length of N: floor(log2(N)) + 1.',
    ],
    edgeCases: [
      'Beware floating point errors in log2(); use bit_length() in Python or a simple while (n > 0) n >>= 1 loop!',
    ],
    timeComplexity: 'O(log N) per query',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    t = data[0]
    for i in range(1, 1 + t):
        print(data[i].bit_length())

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        long long n; cin >> n;
        int k = 0;
        while (n > 0) { k++; n >>= 1; }
        cout << k << "\\n";
    }
    return 0;
}`,
  },
  {
    id: 'cv-counting-rock-samples',
    category: 'codevita',
    title: 'Counting Rock Samples',
    subtitle: 'Count elements falling inside R inclusive [min, max] ranges',
    season: 'Season 8–10',
    year: '2019–2022',
    round: 'MockVita / Pre-Qualifier',
    zone: 'Multi-Zone',
    whereBadge: 'Season 8–10 • MockVita / Round 1',
    verificationNote: 'Verified classic CodeVita / MockVita binary-search query problem.',
    difficulty: 'Easy',
    topic: ['Sorting', 'Binary Search'],
    description:
      'Juan Marquinho collects S rock samples of various integer sizes. Given R inclusive size ranges [L, U], determine how many rock samples fall within each range.',
    inputFormat: 'Line 1: S and R\nLine 2: S space-separated sample sizes\nNext R lines: L and U for each range',
    outputFormat: 'Print count for each range on a new line.',
    constraints: '10 <= S <= 10000, 1 <= R <= 10^6, 1 <= size <= 1000',
    samples: [
      {
        input: '10 2\n345 604 321 433 704 470 808 718 517 811\n300 350\n400 700',
        output: '2\n4',
        explanation: 'In [300,350]: 321, 345 (2). In [400,700]: 433, 470, 517, 604 (4).',
      },
    ],
    approach: [
      'Sort the S rock sample sizes once in O(S log S).',
      'For each query [L, U], answer is upper_bound(U) - lower_bound(L) in O(log S)!',
      '(If max size is small like 1000, prefix sums give O(1) per query!)',
    ],
    edgeCases: [
      'Inclusive boundaries: include samples equal to L and equal to U.',
      'What if L > U? Guard by returning 0.',
    ],
    timeComplexity: 'O((S + R) log S)',
    spaceComplexity: 'O(S)',
    pythonCode: `import sys
from bisect import bisect_left, bisect_right

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    s, r = data[0], data[1]
    samples = sorted(data[2:2+s])
    idx = 2 + s
    out = []
    for _ in range(r):
        lo, hi = data[idx], data[idx+1]
        idx += 2
        if lo > hi:
            out.append("0")
        else:
            out.append(str(bisect_right(samples, hi) - bisect_left(samples, lo)))
    print("\\n".join(out))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, r;
    if (!(cin >> s >> r)) return 0;
    vector<int> a(s);
    for (int i = 0; i < s; i++) cin >> a[i];
    sort(a.begin(), a.end());
    while (r--) {
        int lo, hi; cin >> lo >> hi;
        if (lo > hi) cout << 0 << "\\n";
        else cout << (upper_bound(a.begin(), a.end(), hi) - lower_bound(a.begin(), a.end(), lo)) << "\\n";
    }
    return 0;
}`,
  },
  {
    id: 'cv-bank-compare',
    category: 'codevita',
    title: 'Bank Compare',
    subtitle: 'Compare slab-based compound EMI loan totals across two banks',
    season: 'Season 9 / 10',
    year: '2020–2022',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 9–10 • Round 1 Archive',
    verificationNote: 'Verified CodeVita classic financial-math simulation.',
    difficulty: 'Easy',
    topic: ['Math', 'Simulation'],
    description:
      'Compare loan offers from Bank A and Bank B for principal P and total tenure T years. Each bank defines slabs (years, annualRate%). Using the standard monthly EMI formula for each slab, sum total paid across slabs and output whichever bank costs less ("Bank A" or "Bank B").',
    inputFormat: 'Line 1: Principal P\nLine 2: Tenure T\nNext: N1, followed by N1 lines of (years rate)\nNext: N2, followed by N2 lines of (years rate)',
    outputFormat: '"Bank A" or "Bank B".',
    constraints: 'EMI = P * r / (1 - (1 + r)^(-12*y)), where r = annualRate / 1200 (or per-annum slab formula used in CodeVita)',
    samples: [
      {
        input: '10000\n20\n3\n5 9.5\n10 9.6\n5 8.5\n3\n10 6.9\n5 8.5\n5 7.9',
        output: 'Bank B',
        explanation: 'Bank B has strictly lower interest rates across slabs, resulting in a smaller total EMI payout than Bank A.',
      },
    ],
    approach: [
      'Write a helper totalForBank() that reads slab count N, iterates slabs (yrs, rate), computes monthly rate r = rate / 1200 (or note: CodeVita formula uses slab’s total months = yrs*12 and accumulates EMI * yrs * 12).',
      'Watch out for rate == 0 (division by zero) and use double precision.',
    ],
    edgeCases: [
      'Exact capitalization: "Bank A" or "Bank B" (single space, capital B and letter).',
      'In floating point comparisons, avoid integer truncation of principal or rate.',
    ],
    timeComplexity: 'O(N1 + N2)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    idx = 0
    P = float(data[idx]); idx += 1
    _T = int(data[idx]); idx += 1
    totals = []
    for _ in range(2):
        slabs = int(data[idx]); idx += 1
        sum_emi = 0.0
        for _s in range(slabs):
            yrs = int(data[idx]); rate = float(data[idx+1]); idx += 2
            months = yrs * 12
            if rate == 0:
                sum_emi += P
            else:
                r = rate / 1200.0
                emi = (P * r) / (1.0 - (1.0 + r) ** (-months))
                sum_emi += emi * months
        totals.append(sum_emi)
    print("Bank A" if totals[0] < totals[1] else "Bank B")

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    double P; int T;
    if (!(cin >> P >> T)) return 0;
    double totals[2] = {0.0, 0.0};
    for (int b = 0; b < 2; b++) {
        int slabs; cin >> slabs;
        for (int i = 0; i < slabs; i++) {
            int yrs; double rate;
            cin >> yrs >> rate;
            int months = yrs * 12;
            if (rate == 0.0) totals[b] += P;
            else {
                double r = rate / 1200.0;
                double emi = (P * r) / (1.0 - pow(1.0 + r, -months));
                totals[b] += emi * months;
            }
        }
    }
    cout << (totals[0] < totals[1] ? "Bank A" : "Bank B") << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-railway-station',
    category: 'codevita',
    title: 'Railway Station (Minimum Platforms)',
    subtitle: 'Minimum platforms so no arriving train waits',
    season: 'Season 10 / 11',
    year: '2022–2024',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 10–11 • Round 1 Archive',
    verificationNote: 'Verified classic CodeVita interval/sweep-line problem.',
    difficulty: 'Easy',
    topic: ['Greedy', 'Sorting', 'Two Pointers'],
    description:
      'Given arrival time and stoppage duration of N trains at a railway station, find the minimum number of platforms required so that no train has to wait. If one train arrives at the exact minute another departs, separate platforms are needed.',
    inputFormat: 'Line 1: Integer N\nNext N lines: arrival stoppage (two integers)',
    outputFormat: 'Single integer: minimum platforms required.',
    constraints: '1 <= N <= 10^5, 0 <= arrival, stoppage <= 10^9',
    samples: [
      {
        input: '3\n10 2\n5 10\n13 5',
        output: '2',
        explanation: 'Intervals [arr, dep]: [10,12], [5,15], [13,18]. Max overlap is 2 (at t=10..12 and t=13..15).',
      },
    ],
    approach: [
      'Convert each train into arrival[i] and departure[i] = arrival[i] + stoppage[i].',
      'Sort both arrays independently. Use two pointers i (arrivals) and j (departures).',
      'If arrival[i] <= departure[j], increment active platforms & i; else decrement active & j. Track maximum active.',
    ],
    edgeCases: [
      'Use `<=` (not `<`) when comparing arrival[i] and departure[j] because simultaneous arrival & departure need 2 platforms in CodeVita!',
    ],
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    n = data[0]
    arr, dep = [], []
    idx = 1
    for _ in range(n):
        a, s = data[idx], data[idx+1]
        idx += 2
        arr.append(a)
        dep.append(a + s)
    arr.sort()
    dep.sort()
    i = j = cur = ans = 0
    while i < n and j < n:
        if arr[i] <= dep[j]:
            cur += 1
            ans = max(ans, cur)
            i += 1
        else:
            cur -= 1
            j += 1
    print(ans)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> arr(n), dep(n);
    for (int i = 0; i < n; i++) {
        long long a, s; cin >> a >> s;
        arr[i] = a;
        dep[i] = a + s;
    }
    sort(arr.begin(), arr.end());
    sort(dep.begin(), dep.end());
    int i = 0, j = 0, cur = 0, ans = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) { cur++; ans = max(ans, cur); i++; }
        else { cur--; j++; }
    }
    cout << ans << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-critical-planets',
    category: 'codevita',
    title: 'Critical Planets',
    subtitle: 'Find bridge-adjacent critical nodes (cut vertices / bridge endpoints)',
    season: 'Season 10 / 11',
    year: '2022–2024',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 10–11 • Round 1 Archive',
    verificationNote: 'Classic CodeVita graph problem using Tarjan bridges (both endpoints of every bridge edge are critical planets).',
    difficulty: 'Hard',
    topic: ['Graphs', 'Tarjan Bridges / DFS'],
    description:
      'A galaxy has N planets connected by M bidirectional paths. A planet is "critical" if cutting off a single bridge path isolates it or splits the network — equivalently, every endpoint of a bridge edge (an edge whose removal disconnects the graph). Print all critical planet IDs in ascending order, or -1 if none exist.',
    inputFormat: 'Line 1: M (edges) and N (planets, 0..N-1)\nNext M lines: u v (bidirectional path)',
    outputFormat: 'Critical planet IDs sorted ascending, one per line (or -1 if none).',
    constraints: '1 <= N <= 10^5, 0 <= M <= 2×10^5',
    samples: [
      {
        input: '3 4\n0 1\n1 2\n2 3',
        output: '0\n1\n2\n3',
        explanation: 'Every edge in the path 0-1-2-3 is a bridge, so all endpoints {0, 1, 2, 3} are critical planets.',
      },
      {
        input: '3 3\n0 1\n1 2\n2 0',
        output: '-1',
        explanation: 'It is a cycle — removing any single edge leaves the graph connected. Output: -1.',
      },
    ],
    approach: [
      'Run Tarjan’s Bridge Finding DFS maintaining discovery time disc[u] and lowest reachable time low[u].',
      'Edge (u, v) is a bridge iff low[v] > disc[u].',
      'Whenever a bridge (u, v) is found, mark both u and v as critical. Sort and print unique critical nodes (or -1).',
    ],
    edgeCases: [
      'Increase recursion limit in Python (`sys.setrecursionlimit`) or use iterative DFS for N = 10^5!',
      'Handle disconnected graphs by running DFS from every unvisited node.',
      'Re-read whether your slot asks for bridge endpoints (original Critical Planets) vs articulation points (cut vertices only).',
    ],
    timeComplexity: 'O(N + M)',
    spaceComplexity: 'O(N + M)',
    pythonCode: `import sys
sys.setrecursionlimit(200005)

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    m, n = data[0], data[1]
    adj = [[] for _ in range(n)]
    idx = 2
    for _ in range(m):
        u, v = data[idx], data[idx+1]
        idx += 2
        adj[u].append(v)
        adj[v].append(u)

    disc = [-1] * n
    low = [0] * n
    timer = [0]
    critical = set()

    def dfs(u, parent):
        disc[u] = low[u] = timer[0]
        timer[0] += 1
        for v in adj[u]:
            if v == parent:
                continue
            if disc[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    critical.add(u)
                    critical.add(v)
            else:
                low[u] = min(low[u], disc[v])

    for i in range(n):
        if disc[i] == -1:
            dfs(i, -1)

    if not critical:
        print(-1)
    else:
        for node in sorted(critical):
            print(node)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> adj;
vector<int> disc, low;
set<int> critical;
int timerVal = 0;

void dfs(int u, int p) {
    disc[u] = low[u] = timerVal++;
    for (int v : adj[u]) {
        if (v == p) continue;
        if (disc[v] == -1) {
            dfs(v, u);
            low[u] = min(low[u], low[v]);
            if (low[v] > disc[u]) {
                critical.insert(u);
                critical.insert(v);
            }
        } else {
            low[u] = min(low[u], disc[v]);
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    if (!(cin >> m >> n)) return 0;
    adj.assign(n, {});
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    disc.assign(n, -1);
    low.assign(n, 0);
    for (int i = 0; i < n; i++)
        if (disc[i] == -1) dfs(i, -1);
    if (critical.empty()) cout << -1 << "\\n";
    else for (int x : critical) cout << x << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-grooving-monkeys',
    category: 'codevita',
    title: 'Grooving Monkeys',
    subtitle: 'Find seconds until all monkeys sync back to original positions',
    season: 'Season 9',
    year: '2020',
    round: 'MockVita 2',
    zone: 'MockVita',
    whereBadge: 'Season 9 • 2020 • MockVita 2',
    verificationNote: 'Verified classic MockVita permutation-cycle LCM problem.',
    difficulty: 'Medium',
    topic: ['Number Theory', 'Cycles / LCM'],
    description:
      'N monkeys stand in positions 1..N. Every second, the monkey at position i moves to position P[i] (a permutation of 1..N). Find the minimum positive time T (in seconds) when all monkeys simultaneously return to their original starting positions.',
    inputFormat: 'Line 1: Test cases T\nFor each test case:\n- Line 1: Integer N\n- Line 2: N space-separated integers P[1..N]',
    outputFormat: 'Minimum seconds T for each test case on a new line.',
    constraints: '1 <= T <= 10, 1 <= N <= 10^4',
    samples: [
      {
        input: '1\n6\n3 6 5 4 1 2',
        output: '6',
        explanation: 'Cycles: (1→3→5→1) len 3, (2→6→2) len 2, (4→4) len 1. LCM(3, 2, 1) = 6 seconds.',
      },
    ],
    approach: [
      'Decompose the permutation into disjoint cycles.',
      'Each cycle of length L returns to its start every L seconds.',
      'The first simultaneous sync time is the LCM of all cycle lengths!',
    ],
    edgeCases: [
      'Never brute-force simulate second-by-second — LCM can be huge and causes instant TLE!',
      'Divide before multiplying: `lcm = (lcm // gcd(lcm, c)) * c`.',
    ],
    timeComplexity: 'O(N) per test case',
    spaceComplexity: 'O(N)',
    pythonCode: `import sys, math

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    idx = 0
    t = data[idx]; idx += 1
    out = []
    for _ in range(t):
        n = data[idx]; idx += 1
        p = [x - 1 for x in data[idx:idx+n]]; idx += n
        vis = [False] * n
        ans = 1
        for i in range(n):
            if not vis[i]:
                cur = i
                length = 0
                while not vis[cur]:
                    vis[cur] = True
                    cur = p[cur]
                    length += 1
                ans = ans * length // math.gcd(ans, length)
        out.append(str(ans))
    print("\\n".join(out))

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        int n; cin >> n;
        vector<int> p(n);
        for (int i = 0; i < n; i++) { cin >> p[i]; p[i]--; }
        vector<bool> vis(n, false);
        long long ans = 1;
        for (int i = 0; i < n; i++) {
            if (!vis[i]) {
                int cur = i, len = 0;
                while (!vis[cur]) { vis[cur] = true; cur = p[cur]; len++; }
                ans = (ans / std::gcd(ans, (long long)len)) * len;
            }
        }
        cout << ans << "\\n";
    }
    return 0;
}`,
  },
  {
    id: 'cv-petrol-pump',
    category: 'codevita',
    title: 'Petrol Pump',
    subtitle: 'Partition vehicles across 2 pumps to minimize max fill time',
    season: 'Season 8 / 9',
    year: '2019–2020',
    round: 'MockVita',
    zone: 'MockVita',
    whereBadge: 'Season 8–9 • MockVita Archive',
    verificationNote: 'Verified classic MockVita DP (Partition / Subset Sum) problem.',
    difficulty: 'Medium',
    topic: ['DP', 'Subset Sum'],
    description:
      'A petrol station has 2 identical vending machines pouring 1 litre per second. Given N vehicles needing given litres of fuel, partition them between the 2 pumps to minimize the total time required to fill all vehicles (i.e., minimize max(sum1, sum2)).',
    inputFormat: 'Single line of space-separated integers (fuel needed by each vehicle).',
    outputFormat: 'Single integer: minimum time in seconds.',
    constraints: '1 <= N <= 50, total fuel <= 10^5',
    samples: [
      {
        input: '1 2 3 4 5 10 11 3 6 16',
        output: '31',
        explanation: 'Total = 61. Optimal split puts sum = 30 on Pump 1 and sum = 31 on Pump 2 → min time = 31.',
      },
    ],
    approach: [
      'Find the largest achievable subset sum s <= total // 2 using 1D boolean subset-sum DP.',
      'Answer is total - s (which equals max(s, total - s)).',
    ],
    edgeCases: [
      'In Python, a bitmask DP (`bits |= bits << x`) solves this in 5 lines and runs blazingly fast!',
      'Notice there is NO leading N in the input — read the whole line directly.',
    ],
    timeComplexity: 'O(N · Sum/2)',
    spaceComplexity: 'O(Sum/2)',
    pythonCode: `import sys

def solve():
    arr = list(map(int, sys.stdin.read().split()))
    if not arr:
        return
    total = sum(arr)
    half = total // 2
    bits = 1
    for x in arr:
        bits |= (bits << x)
    for s in range(half, -1, -1):
        if (bits >> s) & 1:
            print(total - s)
            return

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> arr;
    int x, total = 0;
    while (cin >> x) { arr.push_back(x); total += x; }
    if (arr.empty()) return 0;
    int half = total / 2;
    vector<bool> dp(half + 1, false);
    dp[0] = true;
    for (int v : arr) {
        for (int s = half; s >= v; s--)
            if (dp[s - v]) dp[s] = true;
    }
    for (int s = half; s >= 0; s--) {
        if (dp[s]) {
            cout << total - s << "\\n";
            return 0;
        }
    }
    return 0;
}`,
  },
  {
    id: 'cv-dole-out-cadbury',
    category: 'codevita',
    title: 'Dole Out Cadbury',
    subtitle: 'Cut largest square iteratively across all rectangle dimensions',
    season: 'Season 9',
    year: '2020',
    round: 'MockVita 2',
    zone: 'MockVita',
    whereBadge: 'Season 9 • 2020 • MockVita 2',
    verificationNote: 'Verified classic MockVita simulation/math problem.',
    difficulty: 'Easy',
    topic: ['Math', 'Simulation'],
    description:
      'You have rectangular Cadbury bars of every size (L × W) where P <= L <= Q and R <= W <= S. Give each child the largest possible square piece from a bar until nothing remains. Count total children served across all bars.',
    inputFormat: 'Four lines: integers P, Q, R, S.',
    outputFormat: 'Single integer: total square pieces (children served).',
    constraints: '0 < P < Q < 1501, 0 < R < S < 1501',
    samples: [
      {
        input: '5\n7\n3\n4',
        output: '24',
        explanation: 'Bars: (5×3→4), (5×4→5), (6×3→2), (6×4→3), (7×3→5), (7×4→5). Sum = 4+5+2+3+5+5 = 24.',
      },
    ],
    approach: [
      'For rectangle (a, b) with a >= b, subtracting b repeatedly is just Euclidean division: count += a // b, then (a, b) = (b, a % b).',
      'Loop over all L in [P..Q] and W in [R..S] (at most 1500² = 2.25M pairs, super fast in C++ and memoizable in Python!).',
    ],
    edgeCases: [
      'Using repeated subtraction (`a -= b`) instead of division (`a // b`) can TLE on tall skinny bars like (1500, 1)!',
    ],
    timeComplexity: 'O((Q-P)(S-R) log min(Q,S))',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def squares(a, b):
    cnt = 0
    while a and b:
        if a < b:
            a, b = b, a
        cnt += a // b
        a %= b
    return cnt

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if len(data) < 4:
        return
    p, q, r, s = data[0], data[1], data[2], data[3]
    total = 0
    for l in range(p, q + 1):
        for w in range(r, s + 1):
            total += squares(l, w)
    print(total)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int squares(int a, int b) {
    int cnt = 0;
    while (a > 0 && b > 0) {
        if (a < b) swap(a, b);
        cnt += a / b;
        a %= b;
    }
    return cnt;
}

int main() {
    int p, q, r, s;
    if (!(cin >> p >> q >> r >> s)) return 0;
    long long total = 0;
    for (int l = p; l <= q; l++)
        for (int w = r; w <= s; w++)
            total += squares(l, w);
    cout << total << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-distribute-books',
    category: 'codevita',
    title: 'Distribute Books (Derangements)',
    subtitle: 'Count ways no student receives their own book mod 10⁹+7',
    season: 'Season 8 / 9',
    year: '2019–2020',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 8–9 • Round 1 Archive',
    verificationNote: 'Verified classic CodeVita combinatorics / DP problem.',
    difficulty: 'Medium',
    topic: ['Combinatorics', 'DP'],
    description:
      'For an exam, N students bring N books. Redistribute all books such that NO student gets their own original book back (a derangement !N). Print the total number of valid ways modulo 1,000,000,007.',
    inputFormat: 'Single integer N.',
    outputFormat: 'Single integer: number of derangements mod 1000000007.',
    constraints: '1 <= N <= 10^6',
    samples: [
      {
        input: '4',
        output: '9',
        explanation: 'D(1)=0, D(2)=1, D(3)=2, D(4)=3×(2+1)=9.',
      },
    ],
    approach: [
      'Use the derangement recurrence: D(n) = (n - 1) × (D(n - 1) + D(n - 2)) mod (10^9 + 7).',
      'Base cases: D(0) = 1, D(1) = 0, D(2) = 1. Run iteratively in O(1) extra space!',
    ],
    edgeCases: [
      'Take modulo 1000000007 at every step to avoid overflow.',
      'For N == 1, answer is 0.',
    ],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys
MOD = 10**9 + 7

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    if n == 1:
        print(0)
        return
    a, b = 0, 1  # D(1), D(2)
    for i in range(3, n + 1):
        a, b = b, ((i - 1) * (a + b)) % MOD
    print(b)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long MOD = 1000000007LL;
    int n;
    if (!(cin >> n)) return 0;
    if (n == 1) { cout << 0 << "\\n"; return 0; }
    long long a = 0, b = 1; // D(1), D(2)
    for (int i = 3; i <= n; i++) {
        long long c = ((i - 1) * ((a + b) % MOD)) % MOD;
        a = b; b = c;
    }
    cout << b << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-square-free-numbers',
    category: 'codevita',
    title: 'Square Free Numbers',
    subtitle: 'Count divisors of N (>1) not divisible by any perfect square > 1',
    season: 'Season 8',
    year: '2019',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 8 • Round 1 Archive',
    verificationNote: 'Verified classic CodeVita number theory problem.',
    difficulty: 'Easy',
    topic: ['Number Theory', 'Combinatorics'],
    description:
      'A number is called square-free if it is not divisible by any perfect square other than 1. Given an integer N, count how many divisors of N (excluding 1) are square-free.',
    inputFormat: 'Single integer N.',
    outputFormat: 'Single integer count of square-free divisors excluding 1.',
    constraints: '2 <= N <= 10^9 (prime factors <= 19 in original constraint)',
    samples: [
      {
        input: '20',
        output: '3',
        explanation: 'Distinct prime factors of 20 are {2, 5} (k=2). Square-free divisors excluding 1 are 2, 5, 10 → 2^2 - 1 = 3.',
      },
    ],
    approach: [
      'A divisor is square-free iff it is a product of a subset of DISTINCT prime factors of N!',
      'Find k = number of distinct prime factors of N in O(√N).',
      'Total non-empty subsets = 2^k - 1!',
    ],
    edgeCases: [
      'You do NOT need to enumerate all divisors — counting distinct prime factors k gives an instant O(√N) solution.',
      'Even if N = p^10 (one repeated prime), k = 1 so answer is 2^1 - 1 = 1 (just p).',
    ],
    timeComplexity: 'O(√N)',
    spaceComplexity: 'O(1)',
    pythonCode: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    k = 0
    d = 2
    while d * d <= n:
        if n % d == 0:
            k += 1
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        k += 1
    print((1 << k) - 1)

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    if (!(cin >> n)) return 0;
    int k = 0;
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            k++;
            while (n % d == 0) n /= d;
        }
    }
    if (n > 1) k++;
    cout << ((1LL << k) - 1) << "\\n";
    return 0;
}`,
  },
  {
    id: 'cv-kth-largest-factor',
    category: 'codevita',
    title: 'Kth Largest Factor of N',
    subtitle: 'Find K-th highest divisor of N (or 1 if fewer than K factors exist)',
    season: 'Classic Pre-Qualifier',
    year: '2018–2022',
    round: 'Round 1 (Pre-Qualifier)',
    zone: 'Multi-Zone',
    whereBadge: 'Season 7–10 • Round 1 Archive',
    verificationNote: 'Verified classic CodeVita warm-up problem.',
    difficulty: 'Easy',
    topic: ['Number Theory'],
    description:
      'Given a positive integer N and an integer K (comma-separated in the original problem), print the K-th largest factor of N. If N has fewer than K factors, print 1.',
    inputFormat: 'Two integers N,K (handle both comma-separated and space-separated cleanly).',
    outputFormat: 'Single integer: K-th largest factor of N, or 1 if fewer than K factors exist.',
    constraints: '1 <= N <= 10^12, 1 <= K <= 600',
    samples: [
      {
        input: '12,3',
        output: '4',
        explanation: 'Factors descending: 12, 6, 4, 3, 2, 1 → 3rd largest is 4.',
      },
      {
        input: '30,9',
        output: '1',
        explanation: '30 only has 8 factors → fewer than 9 → output 1.',
      },
    ],
    approach: [
      'Collect divisor pairs (d, N//d) for d = 1..sqrt(N) into a list.',
      'Sort descending (or maintain two small/large lists directly in O(√N) without sorting).',
      'If K > len(factors), output 1; else output factors[K - 1].',
    ],
    edgeCases: [
      'Input separator in original CodeVita is a COMMA (`12,3`) — parsing with replace(",", " ") handles both!',
      'Don’t push sqrt(N) twice when N is a perfect square.',
    ],
    timeComplexity: 'O(√N)',
    spaceComplexity: 'O(d(N))',
    pythonCode: `import sys

def solve():
    raw = sys.stdin.read().replace(',', ' ').split()
    if len(raw) < 2:
        return
    n, k = int(raw[0]), int(raw[1])
    small, large = [], []
    d = 1
    while d * d <= n:
        if n % d == 0:
            small.append(d)
            if d != n // d:
                large.append(n // d)
        d += 1
    # Descending order: large (already desc) + reversed(small)
    factors = large + small[::-1]
    print(1 if k > len(factors) else factors[k - 1])

if __name__ == "__main__":
    solve()`,
    cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string line;
    if (!getline(cin, line)) return 0;
    for (char& c : line) if (c == ',') c = ' ';
    stringstream ss(line);
    long long n; int k;
    ss >> n >> k;
    vector<long long> small, large;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d == 0) {
            small.push_back(d);
            if (d != n / d) large.push_back(n / d);
        }
    }
    vector<long long> factors = large;
    for (int i = (int)small.size() - 1; i >= 0; i--) factors.push_back(small[i]);
    if (k > (int)factors.size()) cout << 1 << "\\n";
    else cout << factors[k - 1] << "\\n";
    return 0;
}`,
  },
];
