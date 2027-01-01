import { JobRound, OfferTier } from '../types';

export const OFFER_TIERS: Array<{ id: OfferTier; label: string; packageText: string; detail: string }> = [
  { id: 'pending', label: 'Pending', packageText: 'TBD', detail: 'In progress — awaiting final outcome' },
  { id: 'ninja', label: 'Ninja', packageText: '3.36–3.5 LPA', detail: 'Entry software engineering profile' },
  { id: 'digital', label: 'Digital', packageText: '7.0–7.3 LPA', detail: 'Strong coding + core CS performance' },
  { id: 'prime', label: 'Prime', packageText: '9.0–11.5 LPA', detail: 'Top coding performance + deep DSA/projects' },
];

export const JOB_ROUNDS: JobRound[] = [
  {
    id: 'round-registration',
    code: '01',
    track: 'hiring',
    title: 'Registration & Eligibility Check',
    shortTitle: 'Registration',
    mode: 'Online Portal',
    duration: '15 min',
    target: 'Valid DT/CT ID + Active Season Registration',
    summary:
      'Complete CodeVita registration using your college email and keep your TCS NextStep DT/CT reference ID ready for hiring verification later.',
    whatMatters: [
      'Open to undergraduate, diploma, and postgraduate students across all streams.',
      'Ensure name, graduation year, and college details match official academic records.',
      'Verify academic percentage and backlog criteria before interview verification.',
    ],
    tasks: [
      { id: 'reg-1', label: 'Register on official TCS CodeVita portal' },
      { id: 'reg-2', label: 'Create or verify TCS NextStep DT/CT Reference ID' },
      { id: 'reg-3', label: 'Confirm graduation batch and academic transcripts' },
      { id: 'reg-4', label: 'Note your assigned Zone (Zone 1 / Zone 2) and contest window' },
    ],
  },
  {
    id: 'round-mockvita',
    code: '02',
    track: 'hiring',
    title: 'MockVita Practice Round',
    shortTitle: 'MockVita',
    mode: 'Online • Open',
    duration: 'Optional',
    target: 'Zero environment surprises',
    summary:
      'Run through the real CodeVita judge before Round 1. Verify compiler version, fast I/O parsing, and how Presentation Errors are reported.',
    whatMatters: [
      'Confirm whether your preferred language (C++, Python 3, Java) supports the exact syntax you rely on.',
      'Practice handling EOF, comma-separated input, and output formatting with zero trailing spaces.',
      'Solve at least 2 warm-up problems end-to-end inside the judge editor.',
    ],
    tasks: [
      { id: 'mv-1', label: 'Log in and inspect the CodeVita judge interface' },
      { id: 'mv-2', label: 'Submit at least one Accepted solution in your main language' },
      { id: 'mv-3', label: 'Review the Pre-Submit / Presentation Error checklist' },
    ],
    linkToSection: 'tag',
    linkLabel: 'Open TAG PYQs',
  },
  {
    id: 'round-qualifier-1',
    code: '03',
    track: 'hiring',
    title: 'CodeVita Round 1 (Pre-Qualifier)',
    shortTitle: 'Round 1',
    mode: 'Online • Zone 1 / Zone 2',
    duration: '6 hrs • 6 Qs',
    target: '1–2+ clean Accepted submissions',
    summary:
      'Main global pre-qualifier. Solving even 1 to 2 problems cleanly with zero plagiarism is typically enough to receive a hiring shortlist email.',
    whatMatters: [
      'Spend the first 20 minutes scanning all 6 problems to spot the 2 easiest implementations.',
      'Lock in 1 fully Accepted solution before attempting harder graph or DP problems.',
      'Watch hidden edge cases: N = 0, N = 1, negative values, integer overflow, exact output casing.',
    ],
    tasks: [
      { id: 'r1-1', label: 'Complete Basic Maths + Strings + Arrays Must-Do items from DSA 100' },
      { id: 'r1-2', label: 'Review the TAG Test format and CodeVita hiring rules in Playbook' },
      { id: 'r1-3', label: 'Write 100% original code during the live 6-hour window' },
      { id: 'r1-4', label: 'Record submission verdict and problem names in your notes below' },
    ],
    linkToSection: 'guide',
    linkLabel: 'Open Playbook',
  },
  {
    id: 'round-plag-audit',
    code: '04',
    track: 'hiring',
    title: 'Plagiarism Audit & Shortlist Mail',
    shortTitle: 'Shortlist Audit',
    mode: 'Automated Review',
    duration: '1–4 weeks',
    target: 'Pass similarity check',
    summary:
      'TCS audits every Round 1 submission for code similarity across submissions, public repositories, and AI patterns. Clean solvers receive the TAG test invite.',
    whatMatters: [
      'Do not share code, ideas, or templates with friends during or immediately after the contest.',
      'Check registered email (including Promotions/Spam) daily after Round 1 results publish.',
      'Save a clean explanation of your own submitted logic — interviewers may reference it later.',
    ],
    tasks: [
      { id: 'pa-1', label: 'Review and document your Round 1 solution logic while fresh' },
      { id: 'pa-2', label: 'Monitor email for CodeVita result / ranking / shortlist notification' },
      { id: 'pa-3', label: 'Confirm willingness to attend the hiring drive if prompted' },
    ],
  },
  {
    id: 'round-tag-test',
    code: '05',
    track: 'hiring',
    title: 'TCS TAG Test (Verification Exam)',
    shortTitle: 'TAG Test',
    mode: 'TCS iON • Offline Proctored',
    duration: '90 min • 2 Qs',
    target: '1 Q for interview • 2 Qs for Digital / Prime',
    summary:
      'Test Analysis Group (TAG) authenticates that you wrote your CodeVita code yourself. Strictly offline at a TCS iON center with no internet or autocomplete.',
    whatMatters: [
      'Practice coding raw without IDE autocomplete, Copilot, or browser lookup.',
      'Typical patterns: Arrays, Two Pointers, Sliding Window, HashMaps, Strings, Bit Manipulation, Basic Math.',
      'Partial marks apply across public and hidden test cases — optimize away O(N²) TLEs.',
    ],
    tasks: [
      { id: 'tag-1', label: 'Complete all 18 practice problems in the TAG PYQs tab' },
      { id: 'tag-2', label: 'Finish at least one 90-minute run in the TAG Mock tab (no hints)' },
      { id: 'tag-3', label: 'Print admit card and carry valid government photo ID' },
      { id: 'tag-4', label: 'Complete offline exam at assigned TCS iON center' },
    ],
    linkToSection: 'mock',
    linkLabel: 'Open TAG Mock',
  },
  {
    id: 'round-interview',
    code: '06',
    track: 'hiring',
    title: 'TR + MR + HR Interview Panel',
    shortTitle: 'Interview',
    mode: 'In-Person / Video Panel',
    duration: '30–60 min',
    target: 'Defend code + Core CS + Projects',
    summary:
      'Combined technical, managerial, and HR interview. Panels often open your actual CodeVita or TAG submission and ask you to walk through logic and optimize it.',
    whatMatters: [
      'Dry-run your submitted code, state exact time/space complexity, and discuss edge cases.',
      'Revise OOPs, DBMS (ACID, Normalization, Joins, SQL queries), OS, and Computer Networks.',
      'Prepare crisp explanations of 2 resume projects, trade-offs, and bugs you solved.',
    ],
    tasks: [
      { id: 'int-1', label: 'Rehearse line-by-line walkthrough of your CodeVita & TAG code' },
      { id: 'int-2', label: 'Revise OOPs, DBMS, SQL queries, OS, and CN fundamentals' },
      { id: 'int-3', label: 'Prepare project pitch and standard MR/HR answers' },
      { id: 'int-4', label: 'Keep updated resume, marksheets, and DT/CT ID copies ready' },
    ],
    linkToSection: 'guide',
    linkLabel: 'Interview Notes',
  },
  {
    id: 'round-offer',
    code: '07',
    track: 'hiring',
    title: 'Offer Letter & Final Profile',
    shortTitle: 'Final Offer',
    mode: 'TCS NextStep',
    duration: 'Decision',
    target: 'Ninja / Digital / Prime',
    summary:
      'Final selection outcome is released on the NextStep portal as Ninja, Digital, or Prime based on your combined TAG performance and interview evaluation.',
    whatMatters: [
      'Check NextStep portal status regularly for ILP / background verification steps.',
      'Double-check compensation breakdown, bond/service terms, and joining location.',
      'Select your actual outcome tier above to lock in your tracker.',
    ],
    tasks: [
      { id: 'off-1', label: 'Check final status on TCS NextStep portal' },
      { id: 'off-2', label: 'Review offer letter terms and accept before deadline' },
      { id: 'off-3', label: 'Complete background verification (BGC) documents upload' },
    ],
  },
  {
    id: 'round-qualifier-2',
    code: 'C1',
    track: 'championship',
    title: 'CodeVita Round 2 (Qualifier)',
    shortTitle: 'Round 2',
    mode: 'Online • Top Rankers',
    duration: '8 hrs • 8 Qs',
    target: 'Global top rank for Finale invite',
    summary:
      'Parallel competitive track for top scorers from Round 1. Features harder algorithmic problems across advanced graphs, combinatorics, geometry, and DP.',
    whatMatters: [
      'Stronger emphasis on multi-step simulations, Tarjan/Dijkstra/Flows, and heavy optimization.',
      'Even if targeting the job only, Round 2 rank elevates your profile for Prime consideration.',
    ],
    tasks: [
      { id: 'r2-1', label: 'Confirm Round 2 qualification rank from Round 1 results' },
      { id: 'r2-2', label: 'Review Graph, DP, Geometry, and DSU templates in Playbook' },
      { id: 'r2-3', label: 'Compete in the 8-hour Qualifier round' },
    ],
  },
  {
    id: 'round-finale',
    code: 'C2',
    track: 'championship',
    title: 'CodeVita Grand Finale',
    shortTitle: 'Grand Finale',
    mode: 'Global Championship',
    duration: 'Finale',
    target: 'Top global rank & prize pool',
    summary:
      'Final showdown among the top global coders competing for the title and international cash prize pool.',
    whatMatters: [
      'Focus on speed, mathematical modeling, edge-case discipline, and composure under pressure.',
    ],
    tasks: [
      { id: 'fn-1', label: 'Receive Grand Finale invitation and travel/schedule details' },
      { id: 'fn-2', label: 'Complete final contest session' },
    ],
  },
];
