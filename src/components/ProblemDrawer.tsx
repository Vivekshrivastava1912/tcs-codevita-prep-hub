import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Lightbulb,
  MapPin,
  Star,
  X,
} from 'lucide-react';
import { ProgressEntry, PyqProblem, QuestionStatus } from '../types';
import { CodeBlock } from './CodeBlock';

interface ProblemDrawerProps {
  problem: PyqProblem | null;
  entry: ProgressEntry;
  examMode?: boolean;
  onClose: () => void;
  onStatusChange: (status: QuestionStatus) => void;
  onToggleStar: () => void;
  onNoteChange: (note: string) => void;
}

const difficultyColors = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
  Hard: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
};

export function ProblemDrawer({
  problem,
  entry,
  examMode = false,
  onClose,
  onStatusChange,
  onToggleStar,
  onNoteChange,
}: ProblemDrawerProps) {
  const [lang, setLang] = useState<'python' | 'cpp'>('python');
  const [revealSolution, setRevealSolution] = useState(!examMode);

  useEffect(() => {
    setRevealSolution(!examMode);
  }, [problem?.id, examMode]);

  useEffect(() => {
    if (!problem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [problem, onClose]);

  if (!problem) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside className="relative w-full max-w-3xl bg-white dark:bg-obsidian-900 border-l border-slate-200 dark:border-obsidian-700 h-full overflow-y-auto shadow-2xl flex flex-col">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-obsidian-900/95 backdrop-blur border-b border-slate-200 dark:border-obsidian-700 px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                  <MapPin className="w-3 h-3" />
                  {problem.whereBadge}
                </span>
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${difficultyColors[problem.difficulty]}`}>
                  {problem.difficulty}
                </span>
                {problem.roleOrTrack && (
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25">
                    {problem.roleOrTrack}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                {problem.title}
              </h2>
              {problem.subtitle && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {problem.subtitle}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onToggleStar}
                className={`p-2 rounded-lg border transition-colors ${
                  entry.starred
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                    : 'border-slate-200 dark:border-obsidian-700 text-slate-400 hover:text-amber-500'
                }`}
                title="Bookmark for revision"
              >
                <Star className={`w-4 h-4 ${entry.starred ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-700 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Status buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
            <div className="inline-flex rounded-lg p-1 bg-slate-100 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700">
              {(['unsolved', 'revising', 'solved'] as QuestionStatus[]).map((s) => (
                <button
                  key={s}
                  onClick={() => onStatusChange(s)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${
                    entry.status === s
                      ? s === 'solved'
                        ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                        : s === 'revising'
                        ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                        : 'bg-slate-900 dark:bg-obsidian-700 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {s === 'unsolved' ? 'Not Started' : s}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <Clock className="w-3.5 h-3.5" />
              <span>{problem.timeComplexity}</span>
              <span className="opacity-40">•</span>
              <span>Space {problem.spaceComplexity}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-6 flex-1">
          <div className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 rounded-lg px-3.5 py-2">
            <strong className="text-slate-700 dark:text-slate-200">Source / Where Asked:</strong>{' '}
            {problem.season} ({problem.year}) — {problem.round}, {problem.zone}. {problem.verificationNote}
          </div>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Problem Statement
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
              {problem.description}
            </p>
            {problem.rules && problem.rules.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {problem.rules.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-cyan-500 mt-1">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Input Format
              </h4>
              <p className="text-xs sm:text-sm font-mono whitespace-pre-line text-slate-700 dark:text-slate-200">
                {problem.inputFormat}
              </p>
            </div>
            <div className="rounded-xl p-4 bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Output Format
              </h4>
              <p className="text-xs sm:text-sm font-mono whitespace-pre-line text-slate-700 dark:text-slate-200">
                {problem.outputFormat}
              </p>
            </div>
          </div>

          <div className="rounded-xl px-4 py-3 bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">
              Constraints:
            </span>
            <span className="text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-200">
              {problem.constraints}
            </span>
          </div>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Verified Sample Test Cases
            </h3>
            {problem.samples.map((s, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-obsidian-700 overflow-hidden bg-slate-50 dark:bg-obsidian-850"
              >
                <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-obsidian-700">
                  <div className="p-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Sample Input {idx + 1}
                    </div>
                    <pre className="text-xs sm:text-sm font-mono whitespace-pre-wrap text-slate-900 dark:text-cyan-300">
                      {s.input}
                    </pre>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Sample Output {idx + 1}
                    </div>
                    <pre className="text-xs sm:text-sm font-mono whitespace-pre-wrap text-emerald-600 dark:text-emerald-400">
                      {s.output}
                    </pre>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 border-t border-slate-200 dark:border-obsidian-700 text-xs text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-obsidian-900/50">
                  <strong className="text-slate-800 dark:text-slate-100">Explanation:</strong>{' '}
                  {s.explanation}
                </div>
              </div>
            ))}
          </section>

          {/* Approach & Code (hidden behind toggle in Mock Exam Mode) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Approach & Optimal Code
              </h3>
              {examMode && (
                <button
                  onClick={() => setRevealSolution((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20 transition-colors"
                >
                  {revealSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {revealSolution ? 'Hide Solution' : 'Reveal Hint & Code'}
                </button>
              )}
            </div>

            {revealSolution ? (
              <>
                <div className="rounded-xl p-4 bg-cyan-500/5 border border-cyan-500/20 space-y-2">
                  {problem.approach.map((step, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                {problem.edgeCases.length > 0 && (
                  <div className="rounded-xl p-4 bg-amber-500/5 border border-amber-500/25 space-y-1.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Edge Cases & Presentation Error Traps
                    </div>
                    {problem.edgeCases.map((e, i) => (
                      <div key={i} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex gap-2">
                        <span className="text-amber-500">!</span>
                        <span>{e}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <div className="inline-flex rounded-lg p-1 bg-slate-100 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 mb-3">
                    {(['python', 'cpp'] as const).map((l) => (
                      <button
                        key={l}
                        onClick={() => setLang(l)}
                        className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors ${
                          lang === l
                            ? 'bg-cyan-500 text-slate-950 font-semibold'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {l === 'python' ? 'Python 3' : 'C++17'}
                      </button>
                    ))}
                  </div>
                  <CodeBlock
                    code={lang === 'python' ? problem.pythonCode : problem.cppCode}
                    label={lang === 'python' ? 'Python 3 Solution' : 'C++17 Solution'}
                  />
                </div>
              </>
            ) : (
              <div className="rounded-xl p-6 text-center border border-dashed border-amber-500/40 bg-amber-500/5 text-sm text-amber-700 dark:text-amber-300">
                Mock Exam Mode is active — hints, edge cases, and code are hidden to simulate the offline TCS iON TAG test environment. Click <strong>Reveal Hint & Code</strong> whenever you're ready.
              </div>
            )}
          </section>

          <section>
            <label className="block text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Your Personal Notes / Approach
            </label>
            <textarea
              value={entry.note}
              onChange={(e) => onNoteChange(e.target.value)}
              rows={3}
              placeholder="Write your trick, mistake, or time taken to solve..."
              className="w-full rounded-xl px-4 py-3 text-sm bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </section>
        </div>
      </aside>
    </div>
  );
}
