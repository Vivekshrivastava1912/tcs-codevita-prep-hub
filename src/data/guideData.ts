import { CodeTemplate } from '../types';

export interface PipelineStage {
  step: string;
  title: string;
  badge: string;
  mode: string;
  summary: string;
  details: string[];
  accent: string;
}

export const SELECTION_PIPELINE: PipelineStage[] = [
  {
    step: '01',
    title: 'Registration & MockVita',
    badge: 'Warm-up',
    mode: 'Online • Open',
    summary: 'Open to UG/PG students across branches. MockVita lets you test the CodeVita judge, I/O format, and compiler quirks.',
    details: [
      'Always attempt at least 1 MockVita to verify your language version & I/O speed.',
      'Familiarize yourself with Public vs Private test cases and Presentation Error.',
    ],
    accent: 'cyan',
  },
  {
    step: '02',
    title: 'Round 1: Pre-Qualifier',
    badge: 'Zone 1 / Zone 2',
    mode: 'Online • 6 Hours • 6 Qs',
    summary: 'Regional zone rounds with 6 story-driven coding problems. Solving even 1–2 cleanly without plagiarism unlocks TCS hiring!',
    details: [
      'Q1–Q2: Easy-Medium implementation, string parsing, basic math/greedy.',
      'Q3–Q4: Medium DP, simulation, sliding window, binary search, intervals.',
      'Q5–Q6: Hard Graphs, 0-1 BFS/Dijkstra, computational geometry, state machines.',
    ],
    accent: 'indigo',
  },
  {
    step: '03',
    title: 'Plagiarism Check & TAG Invite',
    badge: 'CRITICAL GATE',
    mode: 'Automated Audit',
    summary: 'TCS runs strict similarity checks on every submitted solution. Clean original code earns an invite to the offline TAG Test.',
    details: [
      'ZERO copy-paste from peers, Telegram groups, GitHub, or AI tools.',
      'Even a single plagiarized submission disqualifies your entire season & hiring pipeline.',
    ],
    accent: 'rose',
  },
  {
    step: '04',
    title: 'TCS TAG Test (Verification)',
    badge: 'TCS iON Offline',
    mode: 'Proctored • 90 Min • 2 Qs',
    summary: 'Test Analysis Group (TAG) authenticates that you wrote your CodeVita code yourself — NO internet, NO AI, plain editor.',
    details: [
      'Difficulty: Easy-Medium to Medium-Hard (Arrays, Strings, Sliding Window, Number Theory, Recursion).',
      'Passing public cases on 1 Q often lands an interview; strong performance on both targets Digital/Prime!',
    ],
    accent: 'amber',
  },
  {
    step: '05',
    title: 'TR + MR + HR Interview',
    badge: 'Hiring Outcome',
    mode: 'Panel Interview',
    summary: 'Interviewers frequently open your actual CodeVita & TAG code and ask you to explain logic, dry-run edge cases, and optimize.',
    details: [
      'TCS Ninja: ~₹3.36–3.5 LPA (entry tier).',
      'TCS Digital: ~₹7.0–7.3 LPA (strong coding + CS fundamentals).',
      'TCS Prime: ~₹9.0–11.5 LPA (elite DSA, graphs/DP + deep project knowledge).',
    ],
    accent: 'emerald',
  },
  {
    step: '06',
    title: 'Round 2 & Grand Finale',
    badge: 'Global Championship',
    mode: 'Top Rankers Only',
    summary: 'Parallel competitive track: Round 2 Qualifier (8 Qs, harder algorithms) leads to the Grand Finale ($20,000 USD prize pool).',
    details: [
      'Round 2 heavily tests advanced Graphs, Combinatorics, DP, and complex Geometry.',
      'Top global finalists compete for the “World’s Best Coder” title and trophies.',
    ],
    accent: 'violet',
  },
];

export const EXAM_PATTERN_SPECS = [
  { label: 'Round 1 Duration', value: '6 Hours', note: 'Inside a 24-hr global zone window' },
  { label: 'Round 1 Questions', value: '6 Coding Qs', note: 'Story-based narrative statements' },
  { label: 'TAG Test Format', value: '90 Min • 2 Qs', note: 'Offline proctored at TCS iON' },
  { label: 'Languages Allowed', value: 'C, C++, Java, Py', note: 'Check active season portal list' },
  { label: 'Scoring Engine', value: 'Test Cases', note: 'Public + Private hidden cases' },
  { label: 'Plagiarism Policy', value: 'Zero Tolerance', note: 'Instant DQ + hiring block' },
];

export const TOPIC_WEIGHTAGE = [
  { topic: 'Simulation, State Machines & Parsing', pct: 26, color: 'bg-cyan-400', examples: "Sai's Mini Project, Elections, Constellation" },
  { topic: 'Arrays, Greedy & Two-Pointers / Intervals', pct: 22, color: 'bg-emerald-400', examples: 'Minimum Gifts, Railway Station, Zero Count' },
  { topic: 'Number Theory, Math & Combinatorics', pct: 20, color: 'bg-indigo-400', examples: 'Consecutive Prime Sum, Grooving Monkeys, Square Free' },
  { topic: 'Dynamic Programming & Recursion', pct: 14, color: 'bg-amber-400', examples: 'Petrol Pump, X From Y, Frankenstein' },
  { topic: 'Graphs, Grids & Shortest Path (BFS/Dijkstra)', pct: 12, color: 'bg-rose-400', examples: 'Desert Queen, Critical Planets, Forest Fire' },
  { topic: 'Computational Geometry & Coordinates', pct: 6, color: 'bg-violet-400', examples: 'Aarav & Arjun, Distance Traveled by Beetle' },
];

export const VERDICT_GUIDE = [
  { code: 'AC', name: 'Accepted', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10', meaning: 'All public & private test cases passed with exact formatting.' },
  { code: 'PE', name: 'Presentation Error', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10', meaning: 'Your LOGIC passed! Only extra/missing spaces, trailing newline, or case/debug print broke the exact diff.' },
  { code: 'WA', name: 'Wrong Answer', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10', meaning: 'Failed logic, boundary case (N=0, N=1, duplicates, negatives), integer overflow, or wrong spelling ("Impossible").' },
  { code: 'TLE', name: 'Time Limit Exceeded', color: 'text-orange-400 border-orange-500/30 bg-orange-500/10', meaning: 'Algorithm too slow (e.g., O(N²) for N=10⁵). Switch to HashMap / Two-Pointer / Sieve / Fast I/O / C++.' },
  { code: 'MLE', name: 'Memory Limit Exceeded', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10', meaning: 'Allocated huge DP table or Python list. Compress DP to 1D or use bytearray for Sieve.' },
  { code: 'RE', name: 'Runtime Error', color: 'text-pink-400 border-pink-500/30 bg-pink-500/10', meaning: 'Divide by zero, out-of-bounds index, Python RecursionError (setrecursionlimit!), or malformed EOF input.' },
  { code: 'CE', name: 'Compile Error', color: 'text-slate-300 border-slate-500/30 bg-slate-500/10', meaning: 'Missing header, syntax error, or unsupported version feature (avoid C++23 features if judge is C++17).' },
];

export const PE_CHECKLIST = [
  { id: 'pe-debug', label: 'Removed ALL debug print / cout / System.out statements' },
  { id: 'pe-space', label: 'No trailing spaces at end of lines (use join() in Python or conditional space in C++/Java)' },
  { id: 'pe-case', label: 'Exact spelling & capitalization verified ("Impossible", "Coalition government", "Bank A", "INVALID INPUT")' },
  { id: 'pe-round', label: 'Floating-point outputs rounded to exact decimal places requested (e.g. f"{ans:.2f}")' },
  { id: 'pe-overflow', label: 'Used 64-bit integer (long long / long) for sums, products, and counts >= 2×10⁹' },
  { id: 'pe-edge', label: 'Dry-ran N=0, N=1, all equal elements, negative numbers, and maximum constraint' },
  { id: 'pe-recursion', label: 'In Python DFS, added sys.setrecursionlimit(200005) or converted to iterative stack' },
  { id: 'pe-input', label: 'Handled comma-separated, extra blank lines, and EOF inputs cleanly without crashing' },
];

export const CODE_TEMPLATES: CodeTemplate[] = [
  {
    id: 'fast-io',
    title: 'Fast I/O & Token Parsing (EOF-Safe)',
    category: 'Boilerplate',
    description: 'CodeVita inputs often have extra blank lines, commas, or unknown lengths. Token reading prevents crashes.',
    cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Unknown length line (e.g. Petrol Pump)
    // vector<long long> a; long long x;
    // while (cin >> x) a.push_back(x);

    // Comma-separated pair (e.g. 12,3)
    // string line; getline(cin, line);
    // replace(line.begin(), line.end(), ',', ' ');
    // stringstream ss(line);

    // Clean space-separated output (no trailing space!)
    vector<int> out = {1, 2, 3};
    for (size_t i = 0; i < out.size(); i++) {
        cout << out[i] << (i + 1 == out.size() ? "\\n" : " ");
    }
    return 0;
}`,
    python: `import sys
sys.setrecursionlimit(200005)

def solve():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    it = iter(tokens)
    # n = int(next(it))
    # arr = [int(next(it)) for _ in range(n)]

    # Comma-safe variant:
    # tokens = sys.stdin.read().replace(',', ' ').split()

    # Exact space-separated print without trailing space:
    out = [1, 2, 3]
    sys.stdout.write(" ".join(map(str, out)) + "\\n")

if __name__ == "__main__":
    solve()`,
    java: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        List<String> tokens = new ArrayList<>();
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line, " ,");
            while (st.hasMoreTokens()) tokens.add(st.nextToken());
        }
        // Use tokens.get(i)...
        int[] out = {1, 2, 3};
        for (int i = 0; i < out.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(out[i]);
        }
        System.out.println(sb.toString());
    }
}`,
  },
  {
    id: 'sieve',
    title: 'Sieve of Eratosthenes + Prime Factors',
    category: 'Number Theory',
    description: 'Essential for Consecutive Prime Sum, Prime Time Again, Goldbach, and Square Free Numbers.',
    cpp: `vector<bool> buildSieve(int n) {
    vector<bool> isPrime(n + 1, true);
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j <= n; j += i)
                isPrime[j] = false;
        }
    }
    return isPrime;
}

long long modPow(long long base, long long exp, long long mod) {
    long long res = 1 % mod;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}`,
    python: `def build_sieve(n: int) -> bytearray:
    sieve = bytearray([1]) * (n + 1)
    if n >= 0: sieve[0] = 0
    if n >= 1: sieve[1] = 0
    for i in range(2, int(n ** 0.5) + 1):
        if sieve[i]:
            sieve[i*i : n+1 : i] = b'\\x00' * (((n - i*i) // i) + 1)
    return sieve

def prime_factors(n: int) -> dict[int, int]:
    factors = {}
    d = 2
    while d * d <= n:
        while n % d == 0:
            factors[d] = factors.get(d, 0) + 1
            n //= d
        d += 1
    if n > 1:
        factors[n] = factors.get(n, 0) + 1
    return factors`,
    java: `static boolean[] buildSieve(int n) {
    boolean[] isPrime = new boolean[n + 1];
    Arrays.fill(isPrime, true);
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;
    for (int i = 2; (long) i * i <= n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j <= n; j += i)
                isPrime[j] = false;
        }
    }
    return isPrime;
}`,
  },
  {
    id: 'grid-bfs',
    title: 'Grid BFS & 0-1 BFS (Shortest Path)',
    category: 'Graphs / Grid',
    description: 'Solves Desert Queen, Forest Fire, Obstacle Game, and multi-source grid wave problems.',
    cpp: `// 0-1 BFS template for grids with edge weights 0 or 1
const int INF = 1e9;
int dr[4] = {1, -1, 0, 0};
int dc[4] = {0, 0, 1, -1};

int zeroOneBFS(int R, int C, pair<int,int> st, pair<int,int> en,
               function<int(int,int,int,int)> weight) {
    vector<vector<int>> dist(R, vector<int>(C, INF));
    deque<pair<int,int>> dq;
    dist[st.first][st.second] = 0;
    dq.push_front(st);
    while (!dq.empty()) {
        auto [r, c] = dq.front(); dq.pop_front();
        if (r == en.first && c == en.second) return dist[r][c];
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
            int w = weight(r, c, nr, nc);
            if (w < 0) continue; // blocked cell
            if (dist[r][c] + w < dist[nr][nc]) {
                dist[nr][nc] = dist[r][c] + w;
                if (w == 0) dq.push_front({nr, nc});
                else dq.push_back({nr, nc});
            }
        }
    }
    return -1;
}`,
    python: `from collections import deque

def grid_bfs(grid, start, end, blocked='M', dirs=((1,0),(-1,0),(0,1),(0,-1))):
    R, C = len(grid), len(grid[0])
    dist = [[-1]*C for _ in range(R)]
    dist[start[0]][start[1]] = 0
    q = deque([start])
    while q:
        r, c = q.popleft()
        if (r, c) == end:
            return dist[r][c]
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != blocked and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))
    return -1`,
    java: `static int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
static int bfs(char[][] grid, int sr, int sc, int er, int ec) {
    int R = grid.length, C = grid[0].length;
    int[][] dist = new int[R][C];
    for (int[] row : dist) Arrays.fill(row, -1);
    ArrayDeque<int[]> q = new ArrayDeque<>();
    dist[sr][sc] = 0;
    q.offer(new int[]{sr, sc});
    while (!q.isEmpty()) {
        int[] cur = q.poll();
        if (cur[0] == er && cur[1] == ec) return dist[cur[0]][cur[1]];
        for (int[] d : dirs) {
            int nr = cur[0] + d[0], nc = cur[1] + d[1];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] != 'M' && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[cur[0]][cur[1]] + 1;
                q.offer(new int[]{nr, nc});
            }
        }
    }
    return -1;
}`,
  },
  {
    id: 'geometry-dsu',
    title: 'DSU (Union-Find) & Shoelace Polygon Area',
    category: 'Graphs & Geometry',
    description: 'DSU handles connectivity/components (The Relationship, Bands); Shoelace computes exact polygon area (Aarav & Arjun).',
    cpp: `struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n), sz(n, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a; sz[a] += sz[b];
        return true;
    }
};

double polygonArea(const vector<pair<double,double>>& pts) {
    double area = 0.0;
    int n = pts.size();
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        area += pts[i].first * pts[j].second - pts[j].first * pts[i].second;
    }
    return fabs(area) / 2.0;
}`,
    python: `class DSU:
    def __init__(self, n):
        self.p = list(range(n))
        self.sz = [1] * n
    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x
    def unite(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b: return False
        if self.sz[a] < self.sz[b]: a, b = b, a
        self.p[b] = a
        self.sz[a] += self.sz[b]
        return True

def polygon_area(pts):
    n = len(pts)
    s = sum(pts[i][0]*pts[(i+1)%n][1] - pts[(i+1)%n][0]*pts[i][1] for i in range(n))
    return abs(s) / 2.0`,
    java: `static class DSU {
    int[] p, sz;
    DSU(int n) {
        p = new int[n]; sz = new int[n];
        for (int i = 0; i < n; i++) { p[i] = i; sz[i] = 1; }
    }
    int find(int x) { return p[x] == x ? x : (p[x] = find(p[x])); }
    boolean unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) { int t = a; a = b; b = t; }
        p[b] = a; sz[a] += sz[b];
        return true;
    }
}`,
  },
];

export const ROADMAP_WEEKS = [
  {
    week: 'Week 1',
    focus: 'Basic Maths + Fast I/O Foundations',
    items: [
      { id: 'w1-1', text: 'Solve DSA #1–#20 (Primes, GCD/LCM, Sieve, Base Conversions, Factorizations)' },
      { id: 'w1-2', text: 'Solve DSA #21–#30 (Modular Exp, Josephus, Climbing Stairs, Set Bits, Divisors)' },
      { id: 'w1-3', text: 'Practice EOF, comma-separated, and zero-trailing-space output in your main language' },
      { id: 'w1-4', text: 'Solve 3 easy CodeVita PYQs: Zero Count, Consecutive Prime Sum, Philaland Coin' },
    ],
  },
  {
    week: 'Week 2',
    focus: 'Strings, Parsing & Two-Pointers',
    items: [
      { id: 'w2-1', text: 'Solve DSA #31–#48 (Anagrams, Palindromes, Sliding Window, Brackets, RLE)' },
      { id: 'w2-2', text: 'Solve DSA #50–#65 (Group Anagrams, Word Break, Edit Distance, Smallest Window)' },
      { id: 'w2-3', text: 'Solve CodeVita parsing PYQs: String Pair, Constellation, Elections' },
      { id: 'w2-4', text: 'Solve TAG PYQs: Sweet Seventeen, Oddly Even, First Non-Repeating Char' },
    ],
  },
  {
    week: 'Week 3',
    focus: 'Arrays, Greedy, Prefix Sum & Binary Search',
    items: [
      { id: 'w3-1', text: 'Solve DSA #66–#84 (Kadane, DNF, Rotate, Subarray Sum K, Two Sum, Leaders)' },
      { id: 'w3-2', text: 'Solve DSA #85–#100 (Intervals, Trapping Rain Water, Sliding Max, Equilibrium, Chocolate)' },
      { id: 'w3-3', text: 'Solve CodeVita Greedy/Search PYQs: Minimum Gifts, Railway Station, Collecting Candies, Counting Rock Samples' },
      { id: 'w3-4', text: 'Complete 1 full 90-minute offline-style TAG Mock in the TAG Test Lab tab (NO Google!)' },
    ],
  },
  {
    week: 'Week 4',
    focus: 'Graphs, DP, Simulation & Interview Polish',
    items: [
      { id: 'w4-1', text: 'Master templates: Grid BFS / 0-1 BFS, Dijkstra, Tarjan Bridges, DSU, Subset Sum DP' },
      { id: 'w4-2', text: 'Solve Hard CodeVita PYQs: Sai’s Mini Project, Desert Queen, X From Y, Critical Planets, Petrol Pump' },
      { id: 'w4-3', text: 'Run a full 3–6 hr timed practice set simulating real CodeVita Zone round conditions' },
      { id: 'w4-4', text: 'Revise OOPs, DBMS (ACID/Joins/Normalization), SQL queries, and rehearse explaining your code!' },
    ],
  },
];

export const INTERVIEW_CHEATSHEET = [
  {
    category: 'Your CodeVita & TAG Code',
    questions: [
      'Explain your exact logic line-by-line from your Round 1 / TAG submission.',
      'What are the time and space complexities? How would you optimize it for N = 10⁶?',
      'Dry-run your code on edge cases (empty input, duplicates, negative numbers, integer overflow).',
    ],
  },
  {
    category: 'Core CS Subjects (Digital / Prime)',
    questions: [
      'OOPs: 4 pillars, compile-time vs runtime polymorphism, virtual functions, abstract class vs interface.',
      'DBMS & SQL: ACID properties, Normalization (1NF→BCNF), INNER vs LEFT JOIN, indexing, 2nd highest salary query.',
      'OS & Networks: Process vs Thread, deadlock conditions, paging/virtual memory, TCP vs UDP, HTTP/HTTPS.',
    ],
  },
  {
    category: 'MR & HR Questions',
    questions: [
      'Walk me through your best resume project, architecture decisions, and one bug you fixed.',
      'Why TCS after clearing CodeVita? Are you open to relocation, night shifts, or new tech stacks?',
      'How do you handle tight deadlines or disagreements inside a team?',
    ],
  },
];
