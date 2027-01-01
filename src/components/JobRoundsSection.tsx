import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { JOB_ROUNDS, OFFER_TIERS } from '../data/jobRounds';
import { OfferTier, RoundEntry, RoundStatus, SectionId } from '../types';

interface JobRoundsSectionProps {
  getRound: (id: string) => RoundEntry;
  setRoundStatus: (id: string, status: RoundStatus) => void;
  toggleRoundTask: (roundId: string, taskId: string) => void;
  updateRoundMeta: (
    roundId: string,
    patch: Partial<Pick<RoundEntry, 'date' | 'location' | 'notes'>>
  ) => void;
  offerTier: OfferTier;
  setOfferTier: (tier: OfferTier) => void;
  onNavigate: (section: SectionId) => void;
}

export function JobRoundsSection({
  getRound,
  setRoundStatus,
  toggleRoundTask,
  updateRoundMeta,
  offerTier,
  setOfferTier,
  onNavigate,
}: JobRoundsSectionProps) {
  const [track, setTrack] = useState<'hiring' | 'championship'>('hiring');
  const [activeId, setActiveId] = useState<string>(JOB_ROUNDS[0].id);

  const hiringRounds = useMemo(() => JOB_ROUNDS.filter((r) => r.track === 'hiring'), []);
  const trackRounds = useMemo(() => JOB_ROUNDS.filter((r) => r.track === track), [track]);

  const activeRound =
    JOB_ROUNDS.find((r) => r.id === activeId) ?? trackRounds[0];
  const activeEntry = getRound(activeRound.id);
  const activeIndex = trackRounds.findIndex((r) => r.id === activeRound.id);

  const clearedHiring = hiringRounds.filter((r) => getRound(r.id).status === 'cleared').length;
  const inProgressHiring = hiringRounds.filter((r) => getRound(r.id).status === 'in_progress').length;
  const progressPct = Math.round((clearedHiring / hiringRounds.length) * 100);

  const cycleStatus = (id: string) => {
    const cur = getRound(id).status;
    const next: RoundStatus =
      cur === 'pending' ? 'in_progress' : cur === 'in_progress' ? 'cleared' : 'pending';
    setRoundStatus(id, next);
  };

  const switchTrack = (nextTrack: 'hiring' | 'championship') => {
    setTrack(nextTrack);
    const first = JOB_ROUNDS.find((r) => r.track === nextTrack);
    if (first) setActiveId(first.id);
  };

  const activeTasksDone = activeRound.tasks.filter((t) => activeEntry.tasksDone[t.id]).length;

  return (
    <div className="space-y-8">
      {/* Top Overview */}
      <div className="pb-6 micro-border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF5A1F]">
            Job Round Tracker
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-900 dark:text-white">
            Click every round you clear on the way to the offer
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Track status, exam dates, TCS iON center details, prep checklists, and personal notes for each stage. Everything saves automatically in your browser.
          </p>
        </div>

        <div className="flex items-end gap-6 shrink-0">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Hiring Progress
            </div>
            <div className="text-3xl font-mono font-semibold text-zinc-900 dark:text-white leading-none mt-1">
              {clearedHiring}
              <span className="text-zinc-500 text-lg">/{hiringRounds.length}</span>
            </div>
          </div>
          <div className="pb-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Active / Cleared
            </div>
            <div className="text-xs font-mono text-[#FF5A1F] mt-1">
              {progressPct}% complete{inProgressHiring > 0 ? ` • ${inProgressHiring} active` : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Clickable Horizontal Round Stepper (Hiring Track) */}
      <div className="space-y-3">
        <div className="h-[2px] w-full bg-zinc-200 dark:bg-white/[0.08] overflow-hidden rounded-full">
          <div
            className="h-full bg-[#FF5A1F] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {hiringRounds.map((r) => {
            const st = getRound(r.id).status;
            const selected = activeRound.id === r.id;
            return (
              <button
                key={r.id}
                onClick={() => {
                  setTrack('hiring');
                  setActiveId(r.id);
                }}
                className={`text-left px-3 py-2.5 rounded-md transition-colors micro-border ${
                  selected
                    ? 'bg-zinc-900 text-white dark:bg-[#161616]'
                    : 'bg-white dark:bg-[#0A0A0A] hover:bg-zinc-100 dark:hover:bg-[#121212]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-mono text-[10px] ${
                      st === 'cleared' || st === 'in_progress'
                        ? 'text-[#FF5A1F]'
                        : selected
                        ? 'text-zinc-400'
                        : 'text-zinc-500'
                    }`}
                  >
                    {r.code}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      st === 'cleared'
                        ? 'bg-[#FF5A1F]'
                        : st === 'in_progress'
                        ? 'bg-[#FF5A1F]/40 ring-1 ring-[#FF5A1F]'
                        : 'bg-zinc-300 dark:bg-white/15'
                    }`}
                  />
                </div>
                <div
                  className={`text-xs font-medium truncate ${
                    selected ? 'text-white' : 'text-zinc-800 dark:text-zinc-200'
                  }`}
                >
                  {r.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Track Switcher + Offer Outcome Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6 micro-border-b md:border-b-0">
          {(
            [
              { id: 'hiring', label: 'Core Job Track (7)' },
              { id: 'championship', label: 'Championship Track (2)' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => switchTrack(t.id)}
              className={`pb-2 text-xs font-medium transition-colors border-b-2 -mb-[1px] ${
                track === t.id
                  ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mr-1.5">
            Target / Result
          </span>
          {OFFER_TIERS.map((tier) => {
            const active = offerTier === tier.id;
            return (
              <button
                key={tier.id}
                onClick={() => setOfferTier(tier.id)}
                title={`${tier.label} — ${tier.packageText}: ${tier.detail}`}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#FF5A1F] text-black font-semibold'
                    : 'bg-zinc-100 dark:bg-[#121212] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Clickable Round List */}
        <div className="lg:col-span-5 rounded-lg bg-white dark:bg-[#0A0A0A] micro-border overflow-hidden micro-divide-y">
          {trackRounds.map((r) => {
            const entry = getRound(r.id);
            const selected = activeRound.id === r.id;
            const doneCount = r.tasks.filter((t) => entry.tasksDone[t.id]).length;
            return (
              <div
                key={r.id}
                onClick={() => setActiveId(r.id)}
                className={`flex items-center gap-3.5 px-4 py-3.5 cursor-pointer transition-colors ${
                  selected
                    ? 'bg-zinc-100 dark:bg-[#141414]'
                    : 'hover:bg-zinc-50 dark:hover:bg-[#101010]'
                }`}
              >
                {/* Quick Status Toggle Circle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    cycleStatus(r.id);
                    setActiveId(r.id);
                  }}
                  title="Click to cycle: Pending → In Progress → Cleared"
                  className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                    entry.status === 'cleared'
                      ? 'bg-[#FF5A1F] text-black'
                      : entry.status === 'in_progress'
                      ? 'bg-[#FF5A1F]/15 text-[#FF5A1F] ring-1 ring-[#FF5A1F]'
                      : 'micro-border text-transparent hover:ring-1 hover:ring-[#FF5A1F]/60'
                  }`}
                >
                  {entry.status === 'cleared' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  {entry.status === 'in_progress' && (
                    <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-zinc-500">{r.code}</span>
                    <span
                      className={`text-sm font-medium truncate ${
                        entry.status === 'cleared'
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      {r.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-500 mt-0.5 font-mono">
                    <span className="truncate">{r.duration}</span>
                    <span className="opacity-40">•</span>
                    <span>
                      {doneCount}/{r.tasks.length} tasks
                    </span>
                    {entry.date && (
                      <>
                        <span className="opacity-40">•</span>
                        <span className="text-[#FF5A1F] truncate">{entry.date}</span>
                      </>
                    )}
                  </div>
                </div>

                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    selected ? 'text-[#FF5A1F]' : 'text-zinc-400 dark:text-zinc-600'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Right: Active Round Detail Panel */}
        <div className="lg:col-span-7 rounded-lg bg-white dark:bg-[#0A0A0A] micro-border p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 micro-border-b">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <span className="text-[#FF5A1F]">Round {activeRound.code}</span>
                <span>•</span>
                <span>{activeRound.mode}</span>
                <span>•</span>
                <span>{activeRound.duration}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-zinc-900 dark:text-white">
                {activeRound.title}
              </h2>
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                Benchmark: <span className="text-zinc-800 dark:text-zinc-200">{activeRound.target}</span>
              </p>
            </div>

            {activeRound.linkToSection && activeRound.linkLabel && (
              <button
                onClick={() => onNavigate(activeRound.linkToSection!)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-zinc-100 dark:bg-[#141414] text-zinc-800 dark:text-zinc-200 hover:text-[#FF5A1F] transition-colors"
              >
                {activeRound.linkLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Clickable 3-State Status Selector */}
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Round Status — Click to update
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'pending', label: 'Pending' },
                  { id: 'in_progress', label: 'In Progress' },
                  { id: 'cleared', label: 'Cleared' },
                ] as Array<{ id: RoundStatus; label: string }>
              ).map((opt) => {
                const active = activeEntry.status === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setRoundStatus(activeRound.id, opt.id)}
                    className={`py-2.5 px-3 rounded-md text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      active
                        ? opt.id === 'cleared'
                          ? 'bg-[#FF5A1F] text-black'
                          : opt.id === 'in_progress'
                          ? 'bg-[#FF5A1F]/15 text-[#FF5A1F] ring-1 ring-[#FF5A1F]/50'
                          : 'bg-zinc-900 dark:bg-zinc-200 text-white dark:text-black'
                        : 'bg-zinc-100 dark:bg-[#121212] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.id === 'cleared' && active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {activeRound.summary}
          </p>

          {/* Interactive Round Checklist */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Action Checklist
              </span>
              <span className="text-[11px] font-mono text-[#FF5A1F]">
                {activeTasksDone}/{activeRound.tasks.length} done
              </span>
            </div>
            <div className="rounded-lg overflow-hidden micro-border micro-divide-y bg-zinc-50 dark:bg-[#0E0E0E]">
              {activeRound.tasks.map((task) => {
                const done = !!activeEntry.tasksDone[task.id];
                return (
                  <button
                    key={task.id}
                    onClick={() => toggleRoundTask(activeRound.id, task.id)}
                    className="w-full text-left flex items-start gap-3 px-4 py-3 hover:bg-zinc-100 dark:hover:bg-[#141414] transition-colors"
                  >
                    <span
                      className={`w-4 h-4 rounded shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                        done
                          ? 'bg-[#FF5A1F] text-black'
                          : 'micro-border bg-white dark:bg-black'
                      }`}
                    >
                      {done && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-xs sm:text-sm ${
                        done
                          ? 'line-through text-zinc-500'
                          : 'text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      {task.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* What Matters */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              Key Notes to Clear This Round
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
              {activeRound.whatMatters.map((point, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="text-[#FF5A1F] font-mono">–</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Personal Round Log */}
          <div className="pt-4 micro-border-t space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              Your Round Log
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-[11px] text-zinc-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Date / Slot
                </span>
                <input
                  type="text"
                  value={activeEntry.date}
                  onChange={(e) => updateRoundMeta(activeRound.id, { date: e.target.value })}
                  placeholder="e.g. Nov 15, 2026 • Zone 2"
                  className="w-full px-3 py-2 rounded-md text-xs bg-zinc-50 dark:bg-[#111111] micro-border text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] text-zinc-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Venue / Center / Link
                </span>
                <input
                  type="text"
                  value={activeEntry.location}
                  onChange={(e) => updateRoundMeta(activeRound.id, { location: e.target.value })}
                  placeholder="e.g. TCS iON Digital Zone / Online"
                  className="w-full px-3 py-2 rounded-md text-xs bg-zinc-50 dark:bg-[#111111] micro-border text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
                />
              </label>
            </div>
            <textarea
              value={activeEntry.notes}
              onChange={(e) => updateRoundMeta(activeRound.id, { notes: e.target.value })}
              rows={3}
              placeholder="Log questions asked, test cases passed, DT/CT ID, interviewer notes, or feedback..."
              className="w-full px-3 py-2 rounded-md text-xs sm:text-sm bg-zinc-50 dark:bg-[#111111] micro-border text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF5A1F]"
            />
          </div>

          {/* Prev / Next */}
          <div className="flex items-center justify-between pt-2">
            <button
              disabled={activeIndex <= 0}
              onClick={() => activeIndex > 0 && setActiveId(trackRounds[activeIndex - 1].id)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Round
            </button>
            <button
              disabled={activeIndex < 0 || activeIndex >= trackRounds.length - 1}
              onClick={() =>
                activeIndex >= 0 &&
                activeIndex < trackRounds.length - 1 &&
                setActiveId(trackRounds[activeIndex + 1].id)
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF5A1F] hover:text-[#FF6E3A] disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              Next Round
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Compensation Reference Strip */}
      <div className="grid sm:grid-cols-3 gap-3 pt-2">
        {OFFER_TIERS.filter((t) => t.id !== 'pending').map((tier) => {
          const selected = offerTier === tier.id;
          return (
            <button
              key={tier.id}
              onClick={() => setOfferTier(tier.id)}
              className={`text-left p-4 rounded-lg transition-colors micro-border ${
                selected
                  ? 'bg-[#FF5A1F]/10'
                  : 'bg-white dark:bg-[#0A0A0A] hover:bg-zinc-50 dark:hover:bg-[#111111]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  TCS {tier.label}
                </span>
                {selected && (
                  <span className="text-[10px] font-mono uppercase text-[#FF5A1F]">Selected</span>
                )}
              </div>
              <div className="text-lg font-mono font-semibold text-zinc-900 dark:text-white mt-1">
                {tier.packageText}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{tier.detail}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
