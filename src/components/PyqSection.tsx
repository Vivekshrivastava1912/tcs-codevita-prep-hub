import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  Shuffle,
  Star,
  Timer,
} from 'lucide-react';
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

const diffStyle = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
  Hard: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
};

function formatTime(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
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

  // 90-minute TAG Mock Exam simulator
  const MOCK_DURATION = 90 * 60;
  const [mockActive, setMockActive] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(MOCK_DURATION);
  const [mockPair, setMockPair] = useState<string[]>([]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const startMockSet = () => {
    const easyOrMed = problems.filter((p) => p.difficulty === 'Easy');
    const medOrHard = problems.filter((p) => p.difficulty !== 'Easy');
    const pick1 = easyOrMed[Math.floor(Math.random() * easyOrMed.length)] ?? problems[0];
    const pick2 =
      medOrHard.filter((p) => p.id !== pick1?.id)[
        Math.floor(Math.random() * Math.max(1, medOrHard.length - (pick1 && pick1.difficulty !== 'Easy' ? 1 : 0)))
      ] ?? problems[1];
    setMockPair([pick1.id, pick2.id].filter(Boolean));
    setSecondsLeft(MOCK_DURATION);
    setMockActive(true);
    setTimerRunning(true);
  };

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
      if (mockActive && mockPair.length > 0 && !mockPair.includes(p.id)) return false;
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
  }, [problems, query, seasonFilter, topicFilter, diffFilter, statusFilter, getPyq, mockActive, mockPair]);

  const pct = problems.length ? Math.round((solvedCount / problems.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
              <MapPin className="w-3.5 h-3.5" />
              {mode === 'codevita'
                ? 'Season 8–12 & MockVita • Verified Year / Round / Zone'
                : 'TCS TAG (TCS iON Offline Verification) • Digital / Prime / Ninja'}
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              {mode === 'codevita'
                ? 'TCS CodeVita Previous Year Questions'
                : 'TCS TAG Test & Digital/Prime PYQ Lab'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {mode === 'codevita'
                ? 'Real story-driven CodeVita problems with exact "Kab & Kaha Aaye" tags (Season, Year, Round, Zone), verified sample I/O, Presentation Error traps, and Python 3 + C++17 solutions.'
                : 'After solving 1+ question legally in CodeVita (passing plagiarism audit), TCS invites you to the offline 90-minute, 2-question TAG verification test at TCS iON. Practice real patterns & launch a timed mock below!'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-right min-w-[180px]">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                PYQ Progress
              </div>
              <div className="text-xl font-display font-bold text-slate-900 dark:text-white font-mono">
                {solvedCount}/{problems.length}{' '}
                <span className="text-sm font-normal text-cyan-500">({pct}%)</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 dark:bg-obsidian-700 mt-1.5 overflow-hidden">
                <div className="h-full bg-cyan-500 transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TAG 90-Min Offline Mock Simulator Bar */}
      {mode === 'tag' && (
        <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-emerald-500/10 border border-indigo-500/25 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-500 dark:text-indigo-300">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                90-Minute TCS iON TAG Mock Simulator
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Picks 2 random questions (1 Easy + 1 Medium) and hides hints/code to simulate proctored offline center conditions.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mockActive && (
              <div
                className={`px-3.5 py-2 rounded-xl font-mono text-base font-bold border ${
                  secondsLeft < 600
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-500'
                    : 'bg-white dark:bg-obsidian-900 border-slate-200 dark:border-obsidian-700 text-slate-900 dark:text-cyan-300'
                }`}
              >
                {formatTime(secondsLeft)}
              </div>
            )}
            {!mockActive ? (
              <button
                onClick={startMockSet}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-500 hover:bg-indigo-400 text-white transition-colors"
              >
                <Shuffle className="w-4 h-4" />
                Start 90-Min Mock (2 Qs)
              </button>
            ) : (
              <>
                <button
                  onClick={() => setTimerRunning((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {timerRunning ? 'Pause' : 'Resume'}
                </button>
                <button
                  onClick={() => {
                    setMockActive(false);
                    setTimerRunning(false);
                    setMockPair([]);
                    setSecondsLeft(MOCK_DURATION);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-slate-300 dark:border-obsidian-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-obsidian-800 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Exit Mock
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {mode === 'codevita' && (
        <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-slate-600 dark:text-slate-300">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            <strong>Accuracy Note:</strong> TCS CodeVita distributes unique question sets across Zone 1, Zone 2 & slots and does not publish an official permanent public archive. The season/round/zone badges below reflect community-verified records (Season 8–12 & MockVita).
          </span>
        </div>
      )}

      {/* Filter Bar */}
      {!mockActive && (
        <div className="rounded-2xl p-4 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search problem name, season, zone, or topic..."
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-700 dark:text-slate-200"
            >
              {seasons.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Seasons / Drives' : s}
                </option>
              ))}
            </select>
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-700 dark:text-slate-200"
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
              className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-700 dark:text-slate-200"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700 text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Status</option>
              <option value="unsolved">Not Started</option>
              <option value="revising">Revising</option>
              <option value="solved">Solved</option>
              <option value="starred">Starred ★</option>
            </select>
          </div>
        </div>
      )}

      {/* Problem Cards Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((p) => {
          const entry = getPyq(p.id);
          return (
            <div
              key={p.id}
              className={`group rounded-2xl p-5 bg-white dark:bg-obsidian-900 border transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                entry.status === 'solved'
                  ? 'border-emerald-500/40 bg-emerald-500/[0.02]'
                  : entry.status === 'revising'
                  ? 'border-amber-500/40 bg-amber-500/[0.02]'
                  : 'border-slate-200 dark:border-obsidian-700 hover:border-cyan-500/50'
              }`}
              onClick={() => setSelected(p)}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {p.whereBadge}
                  </span>
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => togglePyqStar(p.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        entry.starred ? 'text-amber-500 bg-amber-500/10' : 'text-slate-400 hover:text-amber-500'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${entry.starred ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() =>
                        setPyqStatus(
                          p.id,
                          entry.status === 'solved' ? 'unsolved' : 'solved'
                        )
                      }
                      className={`p-1.5 rounded-lg transition-colors ${
                        entry.status === 'solved'
                          ? 'text-emerald-500 bg-emerald-500/10'
                          : 'text-slate-400 hover:text-emerald-500'
                      }`}
                      title="Toggle Solved"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {p.title}
                  </h3>
                  {p.subtitle && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {p.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-obsidian-800">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${diffStyle[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                  {p.topic.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Clock className="w-3 h-3" />
                  <span>{p.timeComplexity}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl p-12 text-center border border-dashed border-slate-300 dark:border-obsidian-700 text-sm text-slate-500">
          No PYQs match your current filter selection.
        </div>
      )}

      <ProblemDrawer
        problem={selected}
        entry={selected ? getPyq(selected.id) : { status: 'unsolved', starred: false, note: '', updatedAt: '' }}
        examMode={mode === 'tag' && mockActive}
        onClose={() => setSelected(null)}
        onStatusChange={(s) => selected && setPyqStatus(selected.id, s)}
        onToggleStar={() => selected && togglePyqStar(selected.id)}
        onNoteChange={(n) => selected && setPyqNote(selected.id, n)}
      />
    </div>
  );
}
