import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  MapPin,
  Star,
  X,
} from 'lucide-react';
import { getPyqLeetCode } from '../data/leetcodeLinks';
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
  const lc = getPyqLeetCode(problem.id);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/75" onClick={onClose} />
      <aside className="relative w-full max-w-3xl bg-white dark:bg-[#0A0A0A] micro-border-l h-full overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-[#0A0A0A] micro-border-b px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <span className="inline-flex items-center gap-1 text-[#FF5A1F]">
                  <MapPin className="w-3 h-3" />
                  {problem.whereBadge}
                </span>
                <span className={problem.difficulty === 'Hard' ? 'text-[#FF5A1F]' : 'text-zinc-500 dark:text-zinc-400'}>
                  {problem.difficulty}
                </span>
                {problem.roleOrTrack && <span>{problem.roleOrTrack}</span>}
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50 leading-tight">
                {problem.title}
              </h2>
              {problem.subtitle && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{problem.subtitle}</p>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={onToggleStar}
                className={`p-2 rounded-md transition-colors ${
                  entry.starred
                    ? 'text-[#FF5A1F]'
                    : 'text-zinc-500 hover:text-[#FF5A1F]'
                }`}
                title="Bookmark problem"
              >
                <Star className={`w-4 h-4 ${entry.starred ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
            <div className="inline-flex items-center gap-1 bg-zinc-100 dark:bg-[#141414] p-1 rounded-md">
              {(['unsolved', 'revising', 'solved'] as QuestionStatus[]).map((s) => {
                const active = entry.status === s;
                return (
                  <button
                    key={s}
                    onClick={() => onStatusChange(s)}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      active
                        ? s === 'solved'
                          ? 'bg-[#FF5A1F] text-black font-semibold'
                          : s === 'revising'
                          ? 'bg-zinc-900 dark:bg-zinc-200 text-white dark:text-black font-semibold'
                          : 'bg-white dark:bg-[#222] text-zinc-900 dark:text-white'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {s === 'unsolved' ? 'Not Started' : s === 'revising' ? 'Revising' : 'Solved'}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{problem.timeComplexity}</span>
              <span className="opacity-40">/</span>
              <span>{problem.spaceComplexity}</span>
            </div>
          </div>

          {lc && (
            <div className="mt-3 pt-3 micro-border-t flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-zinc-500 truncate">
                LeetCode ({lc.matchType}):{' '}
                <span className="text-zinc-800 dark:text-zinc-200">{lc.title}</span>
              </span>
              <a
                href={lc.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold bg-[#FF5A1F] hover:bg-[#FF6E3A] text-black transition-colors shrink-0"
              >
                Open LeetCode
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 space-y-7 flex-1">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-[#121212] rounded-md px-3.5 py-2.5">
            <span className="text-zinc-900 dark:text-zinc-200 font-medium">Source: </span>
            {problem.season} ({problem.year}) — {problem.round}, {problem.zone}. {problem.verificationNote}
            {problem.sourceUrl && problem.sourceName && (
              <>
                {' '}
                <a
                  href={problem.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FF5A1F] hover:underline font-medium inline-flex items-center gap-0.5"
                >
                  Verify on {problem.sourceName}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </>
            )}
          </p>

          <section>
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
              Problem Statement
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-800 dark:text-zinc-200">
              {problem.description}
            </p>
            {problem.rules && problem.rules.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                {problem.rules.map((r, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#FF5A1F] font-mono text-xs mt-1">–</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-lg p-4 bg-zinc-50 dark:bg-[#111111] micro-border">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                Input Format
              </h4>
              <p className="text-xs font-mono whitespace-pre-line text-zinc-700 dark:text-zinc-200 leading-relaxed">
                {problem.inputFormat}
              </p>
            </div>
            <div className="rounded-lg p-4 bg-zinc-50 dark:bg-[#111111] micro-border">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                Output Format
              </h4>
              <p className="text-xs font-mono whitespace-pre-line text-zinc-700 dark:text-zinc-200 leading-relaxed">
                {problem.outputFormat}
              </p>
            </div>
          </div>

          <div className="rounded-lg px-4 py-2.5 bg-zinc-50 dark:bg-[#111111] micro-border text-xs">
            <span className="font-mono uppercase tracking-wider text-zinc-500 mr-2">Constraints</span>
            <span className="font-mono text-zinc-800 dark:text-zinc-200">{problem.constraints}</span>
          </div>

          <section className="space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              Verified Sample Cases
            </h3>
            {problem.samples.map((s, idx) => (
              <div
                key={idx}
                className="rounded-lg overflow-hidden micro-border bg-zinc-50 dark:bg-[#111111]"
              >
                <div className="grid sm:grid-cols-2">
                  <div className="p-3.5 sm:border-r border-black/[0.06] dark:border-white/[0.06]">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                      Input {idx + 1}
                    </div>
                    <pre className="text-xs font-mono whitespace-pre-wrap text-zinc-900 dark:text-zinc-100">
                      {s.input}
                    </pre>
                  </div>
                  <div className="p-3.5 border-t sm:border-t-0 border-black/[0.06] dark:border-white/[0.06]">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                      Output {idx + 1}
                    </div>
                    <pre className="text-xs font-mono whitespace-pre-wrap text-[#FF5A1F]">
                      {s.output}
                    </pre>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 micro-border-t text-xs text-zinc-600 dark:text-zinc-400 bg-white dark:bg-[#0C0C0C]">
                  {s.explanation}
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-[#FF5A1F]" />
                Approach & Code
              </h3>
              {examMode && (
                <button
                  onClick={() => setRevealSolution((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md bg-[#FF5A1F]/10 text-[#FF5A1F] hover:bg-[#FF5A1F]/20 transition-colors"
                >
                  {revealSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {revealSolution ? 'Hide Solution' : 'Reveal Solution'}
                </button>
              )}
            </div>

            {revealSolution ? (
              <>
                <div className="rounded-lg p-4 bg-zinc-50 dark:bg-[#111111] micro-border space-y-2">
                  {problem.approach.map((step, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-200">
                      <Check className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-1" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                {problem.edgeCases.length > 0 && (
                  <div className="rounded-lg p-4 bg-[#FF5A1F]/[0.05] space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#FF5A1F] flex items-center gap-1.5 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Edge Cases & Formatting Traps
                    </div>
                    {problem.edgeCases.map((e, i) => (
                      <div key={i} className="text-xs text-zinc-700 dark:text-zinc-300 flex gap-2">
                        <span className="text-[#FF5A1F] font-mono">!</span>
                        <span>{e}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <div className="inline-flex items-center gap-4 mb-3 micro-border-b w-full">
                    {(['python', 'cpp'] as const).map((l) => (
                      <button
                        key={l}
                        onClick={() => setLang(l)}
                        className={`pb-2 text-xs font-mono font-medium transition-colors border-b-2 -mb-[1px] ${
                          lang === l
                            ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                            : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                        }`}
                      >
                        {l === 'python' ? 'Python 3' : 'C++17'}
                      </button>
                    ))}
                  </div>
                  <CodeBlock
                    code={lang === 'python' ? problem.pythonCode : problem.cppCode}
                    label={lang === 'python' ? 'Python 3' : 'C++17'}
                  />
                </div>
              </>
            ) : (
              <div className="rounded-lg p-6 text-center bg-zinc-50 dark:bg-[#111111] micro-border text-xs text-zinc-500 dark:text-zinc-400">
                Mock mode is active — hints and code are hidden to simulate offline TCS iON exam conditions. Click <strong className="text-[#FF5A1F]">Reveal Solution</strong> when ready.
              </div>
            )}
          </section>

          <section>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
              Personal Notes
            </label>
            <textarea
              value={entry.note}
              onChange={(e) => onNoteChange(e.target.value)}
              rows={3}
              placeholder="Write your trick, mistake, or solve time..."
              className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-[#111111] micro-border text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
            />
          </section>
        </div>
      </aside>
    </div>
  );
}
