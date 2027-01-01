import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  FileText,
  Lightbulb,
  Search,
  Shuffle,
  Star,
  X,
} from 'lucide-react';
import { getDsaLeetCode } from '../data/leetcodeLinks';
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
    const core = DSA_QUESTIONS.filter((q) => !q.isMissingSlot);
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
    return {
      total,
      solved,
      revising,
      starred,
      byTopic,
      pct: total ? Math.round((solved / total) * 100) : 0,
    };
  }, [getDsa]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return DSA_QUESTIONS.filter((q) => {
      if (topic !== 'All' && q.topic !== topic) return false;
      if (diffFilter !== 'All' && q.difficulty !== diffFilter) return false;
      if (onlyMustDo && q.relevance !== 'Must-Do') return false;
      const p = getDsa(q.no);
      if (statusFilter === 'starred' && !p.starred) return false;
      if (statusFilter !== 'all' && statusFilter !== 'starred' && p.status !== statusFilter)
        return false;
      if (needle) {
        const displayTitle = q.isMissingSlot && custom49.title ? custom49.title : q.title;
        const displayDesc =
          q.isMissingSlot && custom49.description ? custom49.description : q.description;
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
    const next: QuestionStatus =
      cur === 'unsolved' ? 'solved' : cur === 'solved' ? 'revising' : 'unsolved';
    setDsaStatus(no, next);
  };

  const pickRandomUnsolved = () => {
    const pool = DSA_QUESTIONS.filter((q) => !q.isMissingSlot && getDsa(q.no).status !== 'solved');
    if (pool.length === 0) return;
    setSelected(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <div className="space-y-6">
      {/* Header Stats Strip */}
      <div className="pb-6 micro-border-b grid lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-5 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF5A1F]">
            DSA Practice Sheet
          </div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-3xl sm:text-4xl font-mono font-semibold tracking-tight text-zinc-900 dark:text-white leading-none">
              {stats.solved}
              <span className="text-zinc-400 dark:text-zinc-600 text-2xl">/{stats.total}</span>
            </h1>
            <span className="text-sm font-mono text-[#FF5A1F]">{stats.pct}% solved</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500 pt-1">
            <span>{stats.revising} revising</span>
            <span>•</span>
            <span>{stats.starred} starred</span>
            <span>•</span>
            <span>{streak}d streak</span>
            <span>•</span>
            <span>{todayCount} today</span>
          </div>
          <div className="h-[2px] w-full bg-zinc-200 dark:bg-white/[0.08] overflow-hidden rounded-full pt-0 mt-2">
            <div
              className="h-full bg-[#FF5A1F] transition-all duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-3 gap-3">
          {(['Basic Maths', 'Strings', 'Arrays'] as DsaTopic[]).map((t) => {
            const info = stats.byTopic[t];
            const pct = info.total ? Math.round((info.solved / info.total) * 100) : 0;
            const active = topic === t;
            return (
              <button
                key={t}
                onClick={() => setTopic(active ? 'All' : t)}
                className={`text-left rounded-lg p-3.5 transition-colors micro-border ${
                  active
                    ? 'bg-zinc-900 text-white dark:bg-[#151515]'
                    : 'bg-white dark:bg-[#0A0A0A] hover:bg-zinc-100 dark:hover:bg-[#111111]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                  <span className="truncate">{t}</span>
                  <span className={active ? 'text-[#FF5A1F]' : ''}>
                    {info.solved}/{info.total}
                  </span>
                </div>
                <div
                  className={`text-xl font-mono font-semibold mt-1.5 ${
                    active ? 'text-white' : 'text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  {pct}%
                </div>
                <div className="h-[2px] bg-zinc-200 dark:bg-white/[0.08] mt-2.5 overflow-hidden">
                  <div
                    className="h-full bg-[#FF5A1F] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Source note */}
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        All <span className="text-zinc-900 dark:text-zinc-200 font-medium">98 entries</span> from the attached PDF (#1–48 and #50–99) are listed with page numbers and LeetCode search links. Serial <span className="font-mono text-zinc-800 dark:text-zinc-200">#49</span> (skipped in source PDF) is an editable slot, and <span className="font-mono text-zinc-800 dark:text-zinc-200">#100</span> (cut off at “Chocolate”) is reconstructed as Chocolate Distribution Problem.
      </p>

      {/* Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by number, title, or description..."
              className="w-full pl-9 pr-4 py-2 rounded-md text-sm bg-white dark:bg-[#0D0D0D] micro-border text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="px-3 py-2 rounded-md text-xs bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
            >
              <option value="all">All Status</option>
              <option value="unsolved">Not Started</option>
              <option value="revising">Revising</option>
              <option value="solved">Solved</option>
              <option value="starred">Starred</option>
            </select>
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value as typeof diffFilter)}
              className="px-3 py-2 rounded-md text-xs bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <button
              onClick={() => setOnlyMustDo((v) => !v)}
              className={`px-3 py-2 rounded-md text-xs font-medium transition-colors micro-border ${
                onlyMustDo
                  ? 'bg-[#FF5A1F]/15 text-[#FF5A1F]'
                  : 'bg-white dark:bg-[#0D0D0D] text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Must-Do Only
            </button>
            <button
              onClick={pickRandomUnsolved}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#FF5A1F] hover:bg-[#FF6E3A] text-black transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Random
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 micro-border-b">
          <div className="flex items-center gap-5 overflow-x-auto">
            {TOPICS.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`pb-2 text-xs font-medium whitespace-nowrap transition-colors border-b-2 -mb-[1px] ${
                  topic === t
                    ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="pb-2 text-[11px] font-mono text-zinc-500">
            {filtered.length} rows
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg overflow-hidden bg-white dark:bg-[#0A0A0A] micro-border">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="micro-border-b bg-zinc-50 dark:bg-[#0E0E0E] text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-2 w-11">Done</th>
                <th className="py-2.5 px-2 w-11">#</th>
                <th className="py-2.5 px-3">Question</th>
                <th className="py-2.5 px-3 hidden md:table-cell w-28">Topic</th>
                <th className="py-2.5 px-3 hidden sm:table-cell w-20">Level</th>
                <th className="py-2.5 px-3 hidden lg:table-cell w-20">Priority</th>
                <th className="py-2.5 px-3 hidden xl:table-cell w-14 text-center">Page</th>
                <th className="py-2.5 pl-2 pr-4 w-28 text-right">Links</th>
              </tr>
            </thead>
            <tbody className="micro-divide-y">
              {filtered.map((q) => {
                const entry = getDsa(q.no);
                const title = q.isMissingSlot && custom49.title ? custom49.title : q.title;
                const desc =
                  q.isMissingSlot && custom49.description ? custom49.description : q.description;
                const lcRef = getDsaLeetCode(q.no, q.leetcodeUrl);
                const link =
                  q.isMissingSlot && custom49.leetcodeUrl ? custom49.leetcodeUrl : lcRef.url;
                return (
                  <tr
                    key={q.no}
                    className={`transition-colors ${
                      entry.status === 'solved'
                        ? 'bg-[#FF5A1F]/[0.03] hover:bg-[#FF5A1F]/[0.06]'
                        : 'hover:bg-zinc-50 dark:hover:bg-[#111111]'
                    }`}
                  >
                    <td className="py-3 pl-4 pr-2">
                      <button
                        onClick={() => cycleStatus(q.no)}
                        title="Click to cycle: Not Started → Solved → Revising"
                        className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                          entry.status === 'solved'
                            ? 'bg-[#FF5A1F] text-black'
                            : entry.status === 'revising'
                            ? 'bg-[#FF5A1F]/15 text-[#FF5A1F] ring-1 ring-[#FF5A1F]/60'
                            : 'micro-border hover:ring-1 hover:ring-[#FF5A1F]/60'
                        }`}
                      >
                        {entry.status === 'solved' && <Check className="w-3 h-3 stroke-[3]" />}
                        {entry.status === 'revising' && <Clock className="w-3 h-3" />}
                      </button>
                    </td>
                    <td className="py-3 px-2 font-mono text-xs text-zinc-500">{q.no}</td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => setSelected(q)}
                        className="text-left block w-full group"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-medium transition-colors group-hover:text-[#FF5A1F] ${
                              entry.status === 'solved'
                                ? 'text-zinc-500 line-through decoration-[#FF5A1F]/50'
                                : 'text-zinc-900 dark:text-zinc-100'
                            }`}
                          >
                            {title}
                          </span>
                          {q.noteBadge && (
                            <span className="text-[10px] font-mono text-[#FF5A1F]">
                              [{q.noteBadge}]
                            </span>
                          )}
                          {entry.note && (
                            <span title="Has notes" className="text-[#FF5A1F]">
                              <FileText className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                          {desc}
                        </p>
                      </button>
                    </td>
                    <td className="py-3 px-3 hidden md:table-cell text-xs text-zinc-500 dark:text-zinc-400">
                      {q.topic}
                    </td>
                    <td className="py-3 px-3 hidden sm:table-cell font-mono text-[11px] uppercase">
                      <span
                        className={
                          q.difficulty === 'Hard'
                            ? 'text-[#FF5A1F]'
                            : q.difficulty === 'Medium'
                            ? 'text-zinc-800 dark:text-zinc-200'
                            : 'text-zinc-500'
                        }
                      >
                        {q.difficulty}
                      </span>
                    </td>
                    <td className="py-3 px-3 hidden lg:table-cell font-mono text-[11px]">
                      <span
                        className={
                          q.relevance === 'Must-Do' ? 'text-[#FF5A1F]' : 'text-zinc-500'
                        }
                      >
                        {q.relevance}
                      </span>
                    </td>
                    <td className="py-3 px-3 hidden xl:table-cell text-center font-mono text-xs text-zinc-500">
                      {q.pdfPage ? `${q.pdfPage}` : '—'}
                    </td>
                    <td className="py-3 pl-2 pr-4">
                      <div className="flex items-center justify-end gap-0.5">
                        <button
                          onClick={() => toggleDsaStar(q.no)}
                          className={`p-1.5 rounded transition-colors ${
                            entry.starred
                              ? 'text-[#FF5A1F]'
                              : 'text-zinc-400 dark:text-zinc-600 hover:text-[#FF5A1F]'
                          }`}
                          title="Star problem"
                        >
                          <Star className={`w-3.5 h-3.5 ${entry.starred ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={() => setSelected(q)}
                          className="p-1.5 rounded text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                          title="Open hint & notes"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={link}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded text-zinc-400 dark:text-zinc-500 hover:text-[#FF5A1F] transition-colors inline-flex items-center gap-1"
                          title={`LeetCode (${lcRef.matchType}): ${lcRef.title}`}
                        >
                          <span className="hidden xl:inline font-mono text-[10px] uppercase">
                            {lcRef.matchType === 'Exact' ? 'LC' : 'LC~'}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-zinc-500">
                    No questions match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/75" onClick={() => setSelected(null)} />
          <aside className="relative w-full max-w-xl bg-white dark:bg-[#0A0A0A] micro-border-l h-full overflow-y-auto p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 micro-border-b">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                  <span className="text-[#FF5A1F]">#{selected.no}</span>
                  <span>•</span>
                  <span>{selected.topic}</span>
                  <span>•</span>
                  <span>{selected.difficulty}</span>
                  <span>•</span>
                  <span>{selected.relevance}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-white">
                  {selected.isMissingSlot && custom49.title ? custom49.title : selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {selected.isMissingSlot && custom49.description
                ? custom49.description
                : selected.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-md bg-zinc-100 dark:bg-[#141414]">
                {(['unsolved', 'revising', 'solved'] as QuestionStatus[]).map((s) => {
                  const active = getDsa(selected.no).status === s;
                  return (
                    <button
                      key={s}
                      onClick={() => setDsaStatus(selected.no, s)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                        active
                          ? s === 'solved'
                            ? 'bg-[#FF5A1F] text-black font-semibold'
                            : s === 'revising'
                            ? 'bg-zinc-900 dark:bg-zinc-200 text-white dark:text-black font-semibold'
                            : 'bg-white dark:bg-[#222] text-zinc-900 dark:text-white'
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                    >
                      {s === 'unsolved' ? 'Not Started' : s === 'revising' ? 'Revising' : 'Solved'}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => toggleDsaStar(selected.no)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium micro-border transition-colors ${
                  getDsa(selected.no).starred
                    ? 'text-[#FF5A1F] bg-[#FF5A1F]/10'
                    : 'text-zinc-500 hover:text-[#FF5A1F]'
                }`}
              >
                <Star
                  className={`w-3.5 h-3.5 ${getDsa(selected.no).starred ? 'fill-current' : ''}`}
                />
                {getDsa(selected.no).starred ? 'Starred' : 'Star'}
              </button>
            </div>

            {selected.isMissingSlot && (
              <div className="rounded-lg p-4 bg-zinc-50 dark:bg-[#111111] micro-border space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#FF5A1F]">
                  Edit Skipped Slot #49
                </div>
                <input
                  value={custom49.title}
                  onChange={(e) => setCustom49({ ...custom49, title: e.target.value })}
                  placeholder="Question title"
                  className="w-full px-3 py-2 rounded-md text-sm bg-white dark:bg-black micro-border text-zinc-900 dark:text-white"
                />
                <input
                  value={custom49.description}
                  onChange={(e) => setCustom49({ ...custom49, description: e.target.value })}
                  placeholder="Short description"
                  className="w-full px-3 py-2 rounded-md text-sm bg-white dark:bg-black micro-border text-zinc-900 dark:text-white"
                />
                <input
                  value={custom49.leetcodeUrl}
                  onChange={(e) => setCustom49({ ...custom49, leetcodeUrl: e.target.value })}
                  placeholder="Practice link (optional)"
                  className="w-full px-3 py-2 rounded-md text-sm bg-white dark:bg-black micro-border text-zinc-900 dark:text-white"
                />
              </div>
            )}

            <div className="rounded-lg p-4 bg-zinc-50 dark:bg-[#111111] micro-border space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#FF5A1F]">
                Approach Hint
              </div>
              <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                {selected.hint}
              </p>
              <p className="text-[11px] font-mono text-zinc-500 pt-1">{selected.complexity}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono">
                  {selected.pdfPage ? `PDF Page ${selected.pdfPage}` : 'Outside original PDF pages'}
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  {getDsaLeetCode(selected.no, selected.leetcodeUrl).matchType} match:{' '}
                  {getDsaLeetCode(selected.no, selected.leetcodeUrl).title}
                </span>
              </div>
              <a
                href={
                  selected.isMissingSlot && custom49.leetcodeUrl
                    ? custom49.leetcodeUrl
                    : getDsaLeetCode(selected.no, selected.leetcodeUrl).url
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md font-semibold bg-[#FF5A1F] hover:bg-[#FF6E3A] text-black transition-colors"
              >
                Open on LeetCode
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Personal Notes
              </label>
              <textarea
                value={getDsa(selected.no).note}
                onChange={(e) => setDsaNote(selected.no, e.target.value)}
                rows={5}
                placeholder="Write edge cases, mistakes, or a short snippet..."
                className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-[#111111] micro-border text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
              />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
