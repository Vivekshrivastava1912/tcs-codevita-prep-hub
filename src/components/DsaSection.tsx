import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Flame,
  Info,
  Lightbulb,
  Search,
  Shuffle,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { DSA_QUESTIONS } from '../data/dsaQuestions';
import {
  CustomSlot,
  DsaQuestion,
  DsaTopic,
  ProgressEntry,
  QuestionStatus,
} from '../types';

interface DsaSectionProps {
  getDsa: (no: number) => ProgressEntry;
  setDsaStatus: (no: number, status: QuestionStatus) => void;
  toggleDsaStar: (no: number) => void;
  setDsaNote: (no: number, note: string) => void;
  custom49: CustomSlot;
  setCustom49: (slot: CustomSlot) => void;
  streak: number;
  todayCount: number;
}

const TOPICS: Array<'All' | DsaTopic> = ['All', 'Basic Maths', 'Strings', 'Arrays'];

const diffStyle = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Hard: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
};

const relStyle = {
  'Must-Do': 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
  High: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  Core: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
};

export function DsaSection({
  getDsa,
  setDsaStatus,
  toggleDsaStar,
  setDsaNote,
  custom49,
  setCustom49,
  streak,
  todayCount,
}: DsaSectionProps) {
  const [topic, setTopic] = useState<'All' | DsaTopic>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | QuestionStatus | 'starred'>('all');
  const [diffFilter, setDiffFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [onlyMustDo, setOnlyMustDo] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<DsaQuestion | null>(null);

  const stats = useMemo(() => {
    const core = DSA_QUESTIONS.filter((q) => !q.isMissingSlot); // 99 real items (98 PDF + #100 Chocolate)
    const total = core.length;
    let solved = 0;
    let revising = 0;
    let starred = 0;
    const byTopic: Record<DsaTopic, { solved: number; total: number }> = {
      'Basic Maths': { solved: 0, total: 0 },
      Strings: { solved: 0, total: 0 },
      Arrays: { solved: 0, total: 0 },
    };
    for (const q of core) {
      byTopic[q.topic].total++;
      const p = getDsa(q.no);
      if (p.status === 'solved') {
        solved++;
        byTopic[q.topic].solved++;
      } else if (p.status === 'revising') {
        revising++;
      }
      if (p.starred) starred++;
    }
    return { total, solved, revising, starred, byTopic, pct: total ? Math.round((solved / total) * 100) : 0 };
  }, [getDsa]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return DSA_QUESTIONS.filter((q) => {
      if (topic !== 'All' && q.topic !== topic) return false;
      if (diffFilter !== 'All' && q.difficulty !== diffFilter) return false;
      if (onlyMustDo && q.relevance !== 'Must-Do') return false;
      const p = getDsa(q.no);
      if (statusFilter === 'starred' && !p.starred) return false;
      if (statusFilter !== 'all' && statusFilter !== 'starred' && p.status !== statusFilter) return false;
      if (needle) {
        const displayTitle = q.isMissingSlot && custom49.title ? custom49.title : q.title;
        const displayDesc = q.isMissingSlot && custom49.description ? custom49.description : q.description;
        return (
          String(q.no).includes(needle) ||
          displayTitle.toLowerCase().includes(needle) ||
          displayDesc.toLowerCase().includes(needle) ||
          q.topic.toLowerCase().includes(needle)
        );
      }
      return true;
    });
  }, [topic, statusFilter, diffFilter, onlyMustDo, query, getDsa, custom49]);

  const cycleStatus = (no: number) => {
    const cur = getDsa(no).status;
    const next: QuestionStatus = cur === 'unsolved' ? 'solved' : cur === 'solved' ? 'revising' : 'unsolved';
    setDsaStatus(no, next);
  };

  const pickRandomUnsolved = () => {
    const pool = DSA_QUESTIONS.filter((q) => !q.isMissingSlot && getDsa(q.no).status !== 'solved');
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelected(pick);
  };

  return (
    <div className="space-y-6">
      {/* Hero Progress Dashboard */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 shadow-sm flex items-center gap-5">
          {/* Progress Ring */}
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                strokeWidth="9"
                className="stroke-slate-200 dark:stroke-obsidian-700"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 42}
                strokeDashoffset={2 * Math.PI * 42 * (1 - stats.pct / 100)}
                className="stroke-cyan-500 transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {stats.pct}%
              </span>
              <span className="text-[10px] font-mono text-slate-500">DONE</span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                100-Question DSA Sheet
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-white font-mono">
                  {stats.solved}/{stats.total}
                </strong>{' '}
                solved • <span className="text-amber-500 font-medium">{stats.revising} revising</span> •{' '}
                <span className="text-cyan-500 font-medium">{stats.starred} starred</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/25">
                <Flame className="w-3.5 h-3.5" />
                {streak}d streak
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                <Sparkles className="w-3.5 h-3.5" />
                {todayCount} solved today
              </span>
            </div>
          </div>
        </div>

        {/* Topic Breakdown Bars */}
        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
          {(['Basic Maths', 'Strings', 'Arrays'] as DsaTopic[]).map((t) => {
            const info = stats.byTopic[t];
            const pct = info.total ? Math.round((info.solved / info.total) * 100) : 0;
            const barColor =
              t === 'Basic Maths'
                ? 'bg-cyan-500'
                : t === 'Strings'
                ? 'bg-indigo-500'
                : 'bg-emerald-500';
            const isSelected = topic === t;
            return (
              <button
                key={t}
                onClick={() => setTopic(isSelected ? 'All' : t)}
                className={`text-left rounded-2xl p-4 border transition-all bg-white dark:bg-obsidian-900 ${
                  isSelected
                    ? 'border-cyan-500 ring-2 ring-cyan-500/20'
                    : 'border-slate-200 dark:border-obsidian-700 hover:border-slate-300 dark:hover:border-obsidian-600'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t}
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-900 dark:text-white">
                    {info.solved}/{info.total}
                  </span>
                </div>
                <div className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-3">
                  {pct}%
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-obsidian-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-2">
                  {t === 'Strings'
                    ? 'PDF #31–65 (skips #49)'
                    : t === 'Arrays'
                    ? 'PDF #66–99 + #100 Chocolate'
                    : 'PDF #1–30'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Transparency Note about PDF #49 & #100 */}
      <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs text-slate-600 dark:text-slate-300">
        <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
        <span>
          <strong>PDF Match Note:</strong> All <strong>98 questions</strong> from your attached sheet (#1–48 & #50–99) are included verbatim with original page numbers & LeetCode search links. Serial <strong>#49</strong> (skipped in source PDF) is an editable bonus slot, and <strong>#100</strong> (cut off at “Chocolate”) is reconstructed as <em>Chocolate Distribution Problem</em>.
        </span>
      </div>

      {/* Filters & Controls */}
      <div className="rounded-2xl p-4 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by #, question title, or description..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            >
              <option value="all">All Status</option>
              <option value="unsolved">Not Started</option>
              <option value="revising">Revising</option>
              <option value="solved">Solved</option>
              <option value="starred">Starred ★</option>
            </select>
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value as typeof diffFilter)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <button
              onClick={() => setOnlyMustDo((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                onlyMustDo
                  ? 'bg-cyan-500/15 border-cyan-500 text-cyan-700 dark:text-cyan-300'
                  : 'bg-slate-50 dark:bg-obsidian-850 border-slate-200 dark:border-obsidian-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              Must-Do Only
            </button>
            <button
              onClick={pickRandomUnsolved}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Random Pick
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  topic === t
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-obsidian-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 font-mono">
            Showing {filtered.length} of {DSA_QUESTIONS.length} rows
          </span>
        </div>
      </div>

      {/* Questions Table */}
      <div className="rounded-2xl overflow-hidden bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-obsidian-700 bg-slate-50/80 dark:bg-obsidian-850 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 pl-4 pr-2 w-12">Done</th>
                <th className="py-3 px-2 w-12">#</th>
                <th className="py-3 px-3">Question & Description</th>
                <th className="py-3 px-3 hidden md:table-cell w-28">Topic</th>
                <th className="py-3 px-3 hidden sm:table-cell w-24">Level</th>
                <th className="py-3 px-3 hidden lg:table-cell w-24">Priority</th>
                <th className="py-3 px-3 hidden xl:table-cell w-16 text-center">PDF</th>
                <th className="py-3 pl-2 pr-4 w-32 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-obsidian-800">
              {filtered.map((q) => {
                const entry = getDsa(q.no);
                const title = q.isMissingSlot && custom49.title ? custom49.title : q.title;
                const desc = q.isMissingSlot && custom49.description ? custom49.description : q.description;
                const link = q.isMissingSlot && custom49.leetcodeUrl ? custom49.leetcodeUrl : q.leetcodeUrl;
                return (
                  <tr
                    key={q.no}
                    className={`group transition-colors ${
                      entry.status === 'solved'
                        ? 'bg-emerald-500/[0.03] hover:bg-emerald-500/[0.07]'
                        : entry.status === 'revising'
                        ? 'bg-amber-500/[0.03] hover:bg-amber-500/[0.07]'
                        : q.isMissingSlot
                        ? 'bg-amber-500/[0.02] hover:bg-slate-50 dark:hover:bg-obsidian-850/70'
                        : 'hover:bg-slate-50 dark:hover:bg-obsidian-850/70'
                    }`}
                  >
                    <td className="py-3 pl-4 pr-2">
                      <button
                        onClick={() => cycleStatus(q.no)}
                        title="Click to cycle: Not Started → Solved → Revising"
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                          entry.status === 'solved'
                            ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                            : entry.status === 'revising'
                            ? 'bg-amber-500/20 border-amber-500 text-amber-500'
                            : 'border-slate-300 dark:border-obsidian-600 hover:border-cyan-500'
                        }`}
                      >
                        {entry.status === 'solved' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        {entry.status === 'revising' && <Clock className="w-3.5 h-3.5" />}
                      </button>
                    </td>
                    <td className="py-3 px-2 font-mono text-xs text-slate-400">{q.no}</td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => setSelected(q)}
                        className="text-left block w-full group/title"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-medium transition-colors group-hover/title:text-cyan-600 dark:group-hover/title:text-cyan-400 ${
                              entry.status === 'solved'
                                ? 'text-slate-500 dark:text-slate-400 line-through decoration-emerald-500/60'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {title}
                          </span>
                          {q.noteBadge && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25">
                              {q.noteBadge}
                            </span>
                          )}
                          {entry.note && (
                            <span title="Has personal notes" className="text-cyan-500">
                              <FileText className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                          {desc}
                        </p>
                      </button>
                    </td>
                    <td className="py-3 px-3 hidden md:table-cell">
                      <span className="text-xs text-slate-600 dark:text-slate-300">{q.topic}</span>
                    </td>
                    <td className="py-3 px-3 hidden sm:table-cell">
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${diffStyle[q.difficulty]}`}>
                        {q.difficulty}
                      </span>
                    </td>
                    <td className="py-3 px-3 hidden lg:table-cell">
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${relStyle[q.relevance]}`}>
                        {q.relevance}
                      </span>
                    </td>
                    <td className="py-3 px-3 hidden xl:table-cell text-center font-mono text-xs text-slate-400">
                      {q.pdfPage ? `p.${q.pdfPage}` : '—'}
                    </td>
                    <td className="py-3 pl-2 pr-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => toggleDsaStar(q.no)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            entry.starred
                              ? 'text-amber-500 bg-amber-500/10'
                              : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-obsidian-800'
                          }`}
                          title="Star for revision"
                        >
                          <Star className={`w-4 h-4 ${entry.starred ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={() => setSelected(q)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-obsidian-800 transition-colors"
                          title="Open hint & notes"
                        >
                          <Lightbulb className="w-4 h-4" />
                        </button>
                        <a
                          href={link}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-obsidian-800 transition-colors"
                          title="Search on LeetCode"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-sm text-slate-500">
                    No questions match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Slide-over Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <aside className="relative w-full max-w-xl bg-white dark:bg-obsidian-900 border-l border-slate-200 dark:border-obsidian-700 h-full overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    #{selected.no}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    {selected.topic}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${diffStyle[selected.difficulty]}`}>
                    {selected.difficulty}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${relStyle[selected.relevance]}`}>
                    {selected.relevance}
                  </span>
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {selected.isMissingSlot && custom49.title ? custom49.title : selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-700 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selected.isMissingSlot && custom49.description ? custom49.description : selected.description}
            </p>

            {/* Status & Bookmark */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700">
                {(['unsolved', 'revising', 'solved'] as QuestionStatus[]).map((s) => {
                  const active = getDsa(selected.no).status === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setDsaStatus(selected.no, s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                        active
                          ? s === 'solved'
                            ? 'bg-emerald-500 text-slate-950 font-semibold'
                            : s === 'revising'
                            ? 'bg-amber-500 text-slate-950 font-semibold'
                            : 'bg-slate-900 dark:bg-obsidian-700 text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {s === 'unsolved' ? 'Not Started' : s}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => toggleDsaStar(selected.no)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  getDsa(selected.no).starred
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                    : 'border-slate-200 dark:border-obsidian-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${getDsa(selected.no).starred ? 'fill-current' : ''}`} />
                {getDsa(selected.no).starred ? 'Starred' : 'Star'}
              </button>
            </div>

            {/* Editable Bonus Slot #49 */}
            {selected.isMissingSlot && (
              <div className="rounded-xl p-4 bg-amber-500/5 border border-amber-500/25 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Customize Skipped Slot #49
                </div>
                <input
                  value={custom49.title}
                  onChange={(e) => setCustom49({ ...custom49, title: e.target.value })}
                  placeholder="Question title (e.g. Encode and Decode Strings)"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700"
                />
                <input
                  value={custom49.description}
                  onChange={(e) => setCustom49({ ...custom49, description: e.target.value })}
                  placeholder="Short description..."
                  className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700"
                />
                <input
                  value={custom49.leetcodeUrl}
                  onChange={(e) => setCustom49({ ...custom49, leetcodeUrl: e.target.value })}
                  placeholder="Practice URL (optional)"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700"
                />
              </div>
            )}

            {/* Hint & Complexity */}
            <div className="rounded-xl p-4 bg-cyan-500/5 border border-cyan-500/20 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                <CheckCircle2 className="w-4 h-4" />
                CodeVita Approach Hint
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.hint}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                Target: {selected.complexity}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>{selected.pdfPage ? `Source PDF Page ${selected.pdfPage}` : 'Not in original PDF page range'}</span>
              <a
                href={selected.isMissingSlot && custom49.leetcodeUrl ? custom49.leetcodeUrl : selected.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-semibold bg-indigo-500 hover:bg-indigo-400 text-white transition-colors"
              >
                Search on LeetCode
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Personal Notes / Edge Cases / Code Reminder
              </label>
              <textarea
                value={getDsa(selected.no).note}
                onChange={(e) => setDsaNote(selected.no, e.target.value)}
                rows={5}
                placeholder="Write your approach, key corner cases, or paste a reminder snippet..."
                className="w-full rounded-xl px-4 py-3 text-sm bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
              />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
