export type SectionId = 'dsa' | 'tag' | 'mock' | 'rounds' | 'guide';

export type QuestionStatus = 'unsolved' | 'revising' | 'solved';

export type RoundStatus = 'pending' | 'in_progress' | 'cleared';

export type OfferTier = 'pending' | 'ninja' | 'digital' | 'prime';

export type DsaTopic = 'Basic Maths' | 'Strings' | 'Arrays';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type CodeVitaRelevance = 'Must-Do' | 'High' | 'Core';

export interface DsaQuestion {
  no: number;
  topic: DsaTopic;
  title: string;
  description: string;
  pdfPage: number | null;
  leetcodeUrl: string;
  difficulty: Difficulty;
  relevance: CodeVitaRelevance;
  hint: string;
  complexity: string;
  isMissingSlot?: boolean;
  isReconstructed?: boolean;
  noteBadge?: string;
}

export interface SampleTestCase {
  input: string;
  output: string;
  explanation: string;
}

export interface PyqProblem {
  id: string;
  category: 'codevita' | 'tag';
  title: string;
  subtitle?: string;
  season: string;
  year: string;
  round: string;
  zone: string;
  whereBadge: string;
  verificationNote: string;
  sourceName?: string;
  sourceUrl?: string;
  difficulty: Difficulty;
  topic: string[];
  roleOrTrack?: string;
  description: string;
  rules?: string[];
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  samples: SampleTestCase[];
  approach: string[];
  edgeCases: string[];
  timeComplexity: string;
  spaceComplexity: string;
  pythonCode: string;
  cppCode: string;
}

export interface JobRoundTask {
  id: string;
  label: string;
}

export interface JobRound {
  id: string;
  code: string;
  track: 'hiring' | 'championship';
  title: string;
  shortTitle: string;
  mode: string;
  duration: string;
  target: string;
  summary: string;
  whatMatters: string[];
  tasks: JobRoundTask[];
  linkToSection?: SectionId;
  linkLabel?: string;
}

export interface RoundEntry {
  status: RoundStatus;
  date: string;
  location: string;
  notes: string;
  tasksDone: Record<string, boolean>;
  updatedAt: string;
}

export interface ProgressEntry {
  status: QuestionStatus;
  starred: boolean;
  note: string;
  updatedAt: string;
}

export interface CustomSlot {
  title: string;
  description: string;
  leetcodeUrl: string;
}

export interface PrepState {
  version: number;
  dsa: Record<number, ProgressEntry>;
  pyq: Record<string, ProgressEntry>;
  rounds: Record<string, RoundEntry>;
  offerTier: OfferTier;
  roadmapDone: Record<string, boolean>;
  peChecklistDone: Record<string, boolean>;
  dailySolved: Record<string, number>;
  custom49: CustomSlot;
  theme: 'dark' | 'light';
}

export interface CodeTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  cpp: string;
  python: string;
  java: string;
}
