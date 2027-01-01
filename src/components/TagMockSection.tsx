import { useEffect, useState } from 'react';
import {
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Timer,
} from 'lucide-react';
import { getPyqLeetCode } from '../data/leetcodeLinks';
import { PE_CHECKLIST } from '../data/guideData';
import { TAG_PYQS } from '../data/tagPyqs';
import { ProgressEntry, QuestionStatus } from '../types';
import { CodeBlock } from './CodeBlock';

interface TagMockSectionProps {
  getPyq: (id: string) => ProgressEntry;
  setPyqStatus: (id: string, status: QuestionStatus) => void;
  peChecklistDone: Record<string, boolean>;
  togglePeCheck: (id: string) => void;
}

const DURATION = 90 * 60;

function fmt(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function TagMockSection({
  getPyq,
  setPyqStatus,
  peChecklistDone,
  togglePeCheck,
}: TagMockSectionProps) {
  const [secondsLeft, setSecondsLeft] = useState(DURATION);
  const [running, setRunning] = useState(false);
  const [pair, setPair] = useState<string[]>(() => [
    TAG_PYQS[0].id,
    TAG_PYQS[6].id,
  ]);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [revealed, setRevealed] = useState(false);
  const [solLang, setSolLang] = useState<'python' | 'cpp'>('python');
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const rollNewMock = () => {
    const easy = TAG_PYQS.filter((p) => p.difficulty === 'Easy');
    const medHard = TAG_PYQS.filter((p) => p.difficulty !== 'Easy');
    const p1 = easy[Math.floor(Math.random() * easy.length)];
    const p2 = medHard[Math.floor(Math.random() * medHard.length)];
    setPair([p1.id, p2.id]);
    setActiveSlot(0);
    setRevealed(false);
    setSecondsLeft(DURATION);
    setRunning(true);
  };

  const problem = TAG_PYQS.find((p) => p.id === pair[activeSlot]) ?? TAG_PYQS[0];
  const entry = getPyq(problem.id);
  const lc = getPyqLeetCode(problem.id);
  const codeDraft = drafts[problem.id] ?? '';

  return (
    <div className="space-y-6">
      {/* Header + Controls */}
      <div className="pb-6 micro-border-b flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF5A1F]">
            Offline Simulation Workbench
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-900 dark:text-white">
            90-Minute TCS iON TAG Mock Lab
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Replicates real proctored TAG conditions: 2 questions (1 Easy + 1 Medium/Hard), 90-minute timer, plain editor with zero autocomplete, and hidden solutions until you choose to reveal them.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-white dark:bg-[#0D0D0D] micro-border font-mono text-lg font-semibold text-zinc-900 dark:text-white">
            <Timer className={`w-4 h-4 ${running ? 'text-[#FF5A1F]' : 'text-zinc-500'}`} />
            <span className={secondsLeft < 600 ? 'text-[#FF5A1F]' : ''}>{fmt(secondsLeft)}</span>
          </div>
          <button
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md text-xs font-semibold bg-[#FF5A1F] hover:bg-[#FF6E3A] text-black transition-colors"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={rollNewMock}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-md text-xs font-medium bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200 hover:text-[#FF5A1F] transition-colors"
            title="Pick 2 fresh questions and restart 90-min clock"
          >
            <Shuffle className="w-3.5 h-3.5" />
            New Set
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setSecondsLeft(DURATION);
            }}
            className="p-2.5 rounded-md bg-white dark:bg-[#0D0D0D] micro-border text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
            title="Reset clock"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Question Switcher (Q1 / Q2) */}
      <div className="flex flex-wrap items-center justify-between gap-3 micro-border-b">
        <div className="flex items-center gap-6">
          {([0, 1] as const).map((idx) => {
            const q = TAG_PYQS.find((p) => p.id === pair[idx]);
            if (!q) return null;
            const st = getPyq(q.id).status;
            const active = activeSlot === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveSlot(idx);
                  setRevealed(false);
                }}
                className={`pb-2.5 inline-flex items-center gap-2 text-xs font-medium border-b-2 -mb-[1px] transition-colors ${
                  active
                    ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <span className="font-mono text-[#FF5A1F]">Q{idx + 1}</span>
                <span className="max-w-[200px] truncate">{q.title}</span>
                <span className="font-mono text-[10px] uppercase text-zinc-500">
                  {q.difficulty}
                </span>
                {st === 'solved' && <Check className="w-3.5 h-3.5 text-[#FF5A1F] stroke-[3]" />}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setPyqStatus(problem.id, entry.status === 'solved' ? 'unsolved' : 'solved')}
          className={`mb-2 inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold transition-colors ${
            entry.status === 'solved'
              ? 'bg-[#FF5A1F] text-black'
              : 'micro-border text-zinc-600 dark:text-zinc-300 hover:text-[#FF5A1F]'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          {entry.status === 'solved' ? 'Marked Solved' : 'Mark Solved'}
        </button>
      </div>

      {/* Split Exam Desk */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left: Statement */}
        <div className="lg:col-span-6 rounded-lg bg-white dark:bg-[#0A0A0A] micro-border p-5 space-y-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
              <span>
                <span className="text-[#FF5A1F]">{problem.roleOrTrack}</span> • {problem.difficulty}
              </span>
              {lc && (
                <a
                  href={lc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF5A1F] transition-colors"
                >
                  LeetCode ({lc.matchType})
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-white">
              {problem.title}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {problem.description}
          </p>

          <div className="space-y-2.5 text-xs font-mono">
            <div className="p-3 rounded-md bg-zinc-50 dark:bg-[#111111] micro-border">
              <div className="text-[10px] uppercase text-zinc-500 mb-1">Input Format</div>
              <div className="whitespace-pre-line text-zinc-800 dark:text-zinc-200">
                {problem.inputFormat}
              </div>
            </div>
            <div className="p-3 rounded-md bg-zinc-50 dark:bg-[#111111] micro-border">
              <div className="text-[10px] uppercase text-zinc-500 mb-1">Output Format</div>
              <div className="whitespace-pre-line text-zinc-800 dark:text-zinc-200">
                {problem.outputFormat}
              </div>
            </div>
            <div className="p-3 rounded-md bg-zinc-50 dark:bg-[#111111] micro-border">
              <span className="text-[10px] uppercase text-zinc-500 mr-2">Constraints</span>
              <span className="text-zinc-800 dark:text-zinc-200">{problem.constraints}</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {problem.samples.map((s, idx) => (
              <div key={idx} className="rounded-md overflow-hidden micro-border bg-zinc-50 dark:bg-[#111111]">
                <div className="grid grid-cols-2">
                  <div className="p-3 border-r border-black/[0.06] dark:border-white/[0.06]">
                    <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">Sample In {idx + 1}</div>
                    <pre className="text-xs font-mono whitespace-pre-wrap text-zinc-900 dark:text-zinc-100">{s.input}</pre>
                  </div>
                  <div className="p-3">
                    <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1">Sample Out {idx + 1}</div>
                    <pre className="text-xs font-mono whitespace-pre-wrap text-[#FF5A1F]">{s.output}</pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Plain Editor + Locked Solution */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-lg overflow-hidden micro-border bg-[#070707]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#0E0E0E] micro-border-b text-[11px] font-mono text-zinc-400">
              <span>Scratchpad Editor (no autocomplete)</span>
              <button
                onClick={() => setDrafts((d) => ({ ...d, [problem.id]: '' }))}
                className="hover:text-[#FF5A1F] transition-colors"
              >
                Clear
              </button>
            </div>
            <textarea
              value={codeDraft}
              onChange={(e) => setDrafts((d) => ({ ...d, [problem.id]: e.target.value }))}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const el = e.currentTarget;
                  const start = el.selectionStart;
                  const end = el.selectionEnd;
                  const next = codeDraft.slice(0, start) + '    ' + codeDraft.slice(end);
                  setDrafts((d) => ({ ...d, [problem.id]: next }));
                  window.requestAnimationFrame(() => {
                    el.selectionStart = el.selectionEnd = start + 4;
                  });
                }
              }}
              spellCheck={false}
              autoComplete="off"
              rows={13}
              placeholder="// Write your solution from scratch without IDE hints or web lookup..."
              className="w-full p-4 bg-[#070707] text-zinc-200 font-mono text-xs sm:text-[13px] leading-relaxed focus:outline-none resize-y placeholder:text-zinc-600"
            />
          </div>

          <div className="rounded-lg p-4 bg-white dark:bg-[#0A0A0A] micro-border space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Reference Solution
              </span>
              <button
                onClick={() => setRevealed((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF5A1F] hover:text-[#FF6E3A]"
              >
                {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {revealed ? 'Hide' : 'Reveal Approach & Code'}
              </button>
            </div>

            {revealed ? (
              <div className="space-y-3 pt-1">
                <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                  {problem.approach.map((step, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-[#FF5A1F] font-mono">–</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="inline-flex gap-4 micro-border-b w-full">
                  {(['python', 'cpp'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setSolLang(l)}
                      className={`pb-1.5 text-xs font-mono border-b-2 -mb-[1px] ${
                        solLang === l
                          ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                          : 'border-transparent text-zinc-500'
                      }`}
                    >
                      {l === 'python' ? 'Python 3' : 'C++17'}
                    </button>
                  ))}
                </div>
                <CodeBlock
                  code={solLang === 'python' ? problem.pythonCode : problem.cppCode}
                  label={solLang === 'python' ? 'Python 3' : 'C++17'}
                />
              </div>
            ) : (
              <p className="text-xs text-zinc-500">
                Hidden during mock practice. Try solving in the scratchpad first, then verify against edge cases and complexity.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Compact PE Checklist */}
      <div className="rounded-lg p-4 bg-white dark:bg-[#0A0A0A] micro-border space-y-3">
        <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
          Quick Pre-Submit Verification
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {PE_CHECKLIST.slice(0, 4).map((c) => {
            const done = !!peChecklistDone[c.id];
            return (
              <button
                key={c.id}
                onClick={() => togglePeCheck(c.id)}
                className="text-left flex items-start gap-2.5 p-2.5 rounded-md bg-zinc-50 dark:bg-[#111111] micro-border hover:bg-zinc-100 dark:hover:bg-[#151515] transition-colors"
              >
                <span
                  className={`w-4 h-4 rounded shrink-0 mt-0.5 flex items-center justify-center ${
                    done ? 'bg-[#FF5A1F] text-black' : 'micro-border'
                  }`}
                >
                  {done && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className={`text-[11px] leading-snug ${done ? 'line-through text-zinc-500' : 'text-zinc-700 dark:text-zinc-300'}`}>
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
