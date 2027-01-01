import { useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  MapPin,
  Search,
  Star,
} from 'lucide-react';
import { getPyqLeetCode } from '../data/leetcodeLinks';
import { ProgressEntry, PyqProblem, QuestionStatus } from '../types';
import { ProblemDrawer } from './ProblemDrawer';

interface PyqSectionProps {
  mode: 'codevita' | 'tag';
  problems: PyqProblem[];
  getPyq: (id: string) => ProgressEntry;
  setPyqStatus: (id: string, status: QuestionStatus) => void;
  togglePyqStar: (id: string) => void;
  setPyqNote: (id: string, note: string) => void;
}

export function PyqSection({
  mode,
  problems,
  getPyq,
  setPyqStatus,
  togglePyqStar,
  setPyqNote,
}: PyqSectionProps) {
  const [query, setQuery] = useState('');
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [topicFilter, setTopicFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | QuestionStatus | 'starred'>('all');
  const [selected, setSelected] = useState<PyqProblem | null>(null);

  const seasons = useMemo(
    () => ['All', ...Array.from(new Set(problems.map((p) => p.season)))],
    [problems]
  );

  const topics = useMemo(() => {
    const set = new Set<string>();
    problems.forEach((p) => p.topic.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).sort()];
  }, [problems]);

  const solvedCount = useMemo(
    () => problems.filter((p) => getPyq(p.id).status === 'solved').length,
    [problems, getPyq]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return problems.filter((p) => {
      if (seasonFilter !== 'All' && p.season !== seasonFilter) return false;
      if (topicFilter !== 'All' && !p.topic.includes(topicFilter)) return false;
      if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
      const entry = getPyq(p.id);
      if (statusFilter === 'starred' && !entry.starred) return false;
      if (statusFilter !== 'all' && statusFilter !== 'starred' && entry.status !== statusFilter)
        return false;
      if (needle) {
        return (
          p.title.toLowerCase().includes(needle) ||
          p.description.toLowerCase().includes(needle) ||
          p.whereBadge.toLowerCase().includes(needle) ||
          p.topic.some((t) => t.toLowerCase().includes(needle))
        );
      }
      return true;
    });
  }, [problems, query, seasonFilter, topicFilter, diffFilter, statusFilter, getPyq]);

  const pct = problems.length ? Math.round((solvedCount / problems.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-6 micro-border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF5A1F]">
            {mode === 'codevita'
              ? 'Season 8–12 & MockVita Archive'
              : 'TCS iON Offline Verification Lab'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-900 dark:text-white">
            {mode === 'codevita'
              ? 'CodeVita Previous Year Questions'
              : 'TCS TAG Test & Hiring Questions'}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {mode === 'codevita'
              ? 'Past CodeVita and MockVita problems tagged with season, year, round, and zone — complete with verified samples, direct LeetCode equivalents, formatting traps, and Python 3 / C++17 code.'
              : 'Solving 1+ problem cleanly in CodeVita invites you to the offline 90-minute, 2-question TAG verification exam at TCS iON. Drill verified patterns with direct LeetCode links or run a timed mock below.'}
          </p>
        </div>

        <div className="shrink-0 min-w-[160px] space-y-1.5">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-2xl font-mono font-semibold text-zinc-900 dark:text-white">
              {solvedCount}
              <span className="text-zinc-500 text-base">/{problems.length}</span>
            </span>
            <span className="text-xs font-mono text-[#FF5A1F]">{pct}%</span>
          </div>
          <div className="h-[2px] w-full bg-zinc-200 dark:bg-white/[0.08] overflow-hidden">
            <div className="h-full bg-[#FF5A1F] transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            Solved
          </div>
        </div>
      </div>

      {mode === 'tag' && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Verification note: TCS iON conducts offline TAG exams under NDA without publishing official papers. Every entry below is backed by trusted TCS NQT, Digital, Prime, and TAG reports on{' '}
          <a href="https://www.geeksforgeeks.org/tcs-coding-interview-questions/" target="_blank" rel="noreferrer" className="text-[#FF5A1F] hover:underline">
            GeeksforGeeks
          </a>
          ,{' '}
          <a href="https://prepinsta.com/tcs-coding-questions/" target="_blank" rel="noreferrer" className="text-[#FF5A1F] hover:underline">
            PrepInsta
          </a>
          , and LeetCode Discuss. Every card includes a direct LeetCode problem link (<span className="font-mono">Exact</span> or <span className="font-mono">Similar</span>).
        </p>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search problem, season, zone, or topic..."
              className="w-full pl-9 pr-4 py-2 rounded-md text-sm bg-white dark:bg-[#0D0D0D] micro-border text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value)}
              className="px-3 py-2 rounded-md text-xs bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200"
            >
              {seasons.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Seasons' : s}
                </option>
              ))}
            </select>
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="px-3 py-2 rounded-md text-xs bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200"
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Topics' : t}
                </option>
              ))}
            </select>
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value)}
              className="px-3 py-2 rounded-md text-xs bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="px-3 py-2 rounded-md text-xs bg-white dark:bg-[#0D0D0D] micro-border text-zinc-700 dark:text-zinc-200"
            >
              <option value="all">All Status</option>
              <option value="unsolved">Not Started</option>
              <option value="revising">Revising</option>
              <option value="solved">Solved</option>
              <option value="starred">Starred</option>
            </select>
          </div>
        </div>

      {/* Problem Grid */}
      <div className="grid md:grid-cols-2 gap-3.5">
        {filtered.map((p) => {
          const entry = getPyq(p.id);
          const lc = getPyqLeetCode(p.id);
          return (
            <div
              key={p.id}
              onClick={() => setSelected(p)}
              className={`group rounded-lg p-5 micro-border transition-colors flex flex-col justify-between gap-4 cursor-pointer ${
                entry.status === 'solved'
                  ? 'bg-[#FF5A1F]/[0.04] hover:bg-[#FF5A1F]/[0.07]'
                  : 'bg-white dark:bg-[#0A0A0A] hover:bg-zinc-50 dark:hover:bg-[#111111]'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#FF5A1F]">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {p.whereBadge}
                  </span>
                  <div
                    className="flex items-center gap-1 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => togglePyqStar(p.id)}
                      className={`p-1 rounded transition-colors ${
                        entry.starred
                          ? 'text-[#FF5A1F]'
                          : 'text-zinc-400 dark:text-zinc-600 hover:text-[#FF5A1F]'
                      }`}
                      title="Star"
                    >
                      <Star className={`w-3.5 h-3.5 ${entry.starred ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() =>
                        setPyqStatus(p.id, entry.status === 'solved' ? 'unsolved' : 'solved')
                      }
                      className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                        entry.status === 'solved'
                          ? 'bg-[#FF5A1F] text-black'
                          : 'micro-border text-transparent hover:ring-1 hover:ring-[#FF5A1F]/60'
                      }`}
                      title="Toggle Solved"
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50 group-hover:text-[#FF5A1F] transition-colors">
                    {p.title}
                  </h3>
                  {p.subtitle && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{p.subtitle}</p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 micro-border-t">
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono">
                  <span
                    className={
                      p.difficulty === 'Hard'
                        ? 'text-[#FF5A1F] uppercase'
                        : 'text-zinc-500 dark:text-zinc-400 uppercase'
                    }
                  >
                    {p.difficulty}
                  </span>
                  <span className="text-zinc-400 dark:text-zinc-700">/</span>
                  <span className="text-zinc-500">{p.topic.slice(0, 2).join(', ')}</span>
                </div>

                <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  {p.sourceUrl && p.sourceName && (
                    <a
                      href={p.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={`Verified source: ${p.sourceName}`}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                    >
                      <span>{p.sourceName}</span>
                    </a>
                  )}
                  {lc && (
                    <a
                      href={lc.url}
                      target="_blank"
                      rel="noreferrer"
                      title={`LeetCode (${lc.matchType}): ${lc.title}`}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FF5A1F] hover:text-[#FF6E3A] transition-colors"
                    >
                      <span>LC: {lc.matchType}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg p-12 text-center micro-border text-xs text-zinc-500">
          No problems match your current filters.
        </div>
      )}

      <ProblemDrawer
        problem={selected}
        entry={
          selected
            ? getPyq(selected.id)
            : { status: 'unsolved', starred: false, note: '', updatedAt: '' }
        }
        examMode={false}
        onClose={() => setSelected(null)}
        onStatusChange={(s) => selected && setPyqStatus(selected.id, s)}
        onToggleStar={() => selected && togglePyqStar(selected.id)}
        onNoteChange={(n) => selected && setPyqNote(selected.id, n)}
      />
    </div>
  );
}
