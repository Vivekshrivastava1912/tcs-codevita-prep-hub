import { useRef, useState } from 'react';
import {
  CheckSquare,
  Compass,
  Download,
  ListChecks,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Timer,
  Upload,
} from 'lucide-react';
import { DSA_QUESTIONS } from './data/dsaQuestions';
import { JOB_ROUNDS } from './data/jobRounds';
import { TAG_PYQS } from './data/tagPyqs';
import { DsaSection } from './components/DsaSection';
import { GuideSection } from './components/GuideSection';
import { JobRoundsSection } from './components/JobRoundsSection';
import { PyqSection } from './components/PyqSection';
import { TagMockSection } from './components/TagMockSection';
import { usePrepStore } from './hooks/usePrepStore';
import { SectionId } from './types';

const NAV_ITEMS: Array<{ id: SectionId; label: string; short: string; icon: typeof ListChecks }> = [
  { id: 'dsa', label: 'DSA 100', short: 'DSA', icon: ListChecks },
  { id: 'tag', label: 'TAG PYQs', short: 'PYQs', icon: ShieldCheck },
  { id: 'mock', label: 'TAG Mock', short: 'Mock', icon: Timer },
  { id: 'rounds', label: 'Job Rounds', short: 'Rounds', icon: CheckSquare },
  { id: 'guide', label: 'Playbook', short: 'Guide', icon: Compass },
];

export default function App() {
  const [section, setSection] = useState<SectionId>('dsa');
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const store = usePrepStore();

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const dsaSolved = DSA_QUESTIONS.filter(
    (q) => !q.isMissingSlot && store.getDsa(q.no).status === 'solved'
  ).length;
  const tagSolved = TAG_PYQS.filter((p) => store.getPyq(p.id).status === 'solved').length;
  const hiringTotal = JOB_ROUNDS.filter((r) => r.track === 'hiring').length;
  const roundsCleared = JOB_ROUNDS.filter(
    (r) => r.track === 'hiring' && store.getRound(r.id).status === 'cleared'
  ).length;

  const badgeCounts: Record<SectionId, string> = {
    dsa: `${dsaSolved}/99`,
    tag: `${tagSolved}/${TAG_PYQS.length}`,
    mock: '90m',
    rounds: `${roundsCleared}/${hiringTotal}`,
    guide: 'Ref',
  };

  const handleExport = () => {
    const blob = new Blob([store.exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codevita-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Backup exported as JSON.');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = store.importJson(String(reader.result ?? ''));
      if (res.ok) notify('Backup restored.');
      else notify(res.error ?? 'Failed to import backup.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset all saved progress, rounds, notes, and checklists?')) {
      store.resetAll();
      notify('All progress reset.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-black text-[#111111] dark:text-[#F5F5F5] transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-30 micro-border-b bg-[#FAFAFA]/95 dark:bg-black/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => setSection('dsa')}
            className="flex items-center gap-2 shrink-0 text-left"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
            <span className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
              codevita<span className="text-[#FF5A1F]">.</span>prep
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 h-full">
            {NAV_ITEMS.map(({ id, label }) => {
              const active = section === id;
              return (
                <button
                  key={id}
                  onClick={() => setSection(id)}
                  className={`h-full inline-flex items-center gap-2 text-xs font-medium transition-colors border-b-2 ${
                    active
                      ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                      : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? 'text-[#FF5A1F]' : 'text-zinc-400 dark:text-zinc-600'
                    }`}
                  >
                    {badgeCounts[id]}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Utilities */}
          <div className="flex items-center gap-1 shrink-0">
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImport}
            />
            <button
              onClick={handleExport}
              className="p-2 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              title="Export backup JSON"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="p-2 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              title="Import backup JSON"
            >
              <Upload className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-2 rounded-md text-zinc-500 hover:text-[#FF5A1F] transition-colors hidden sm:inline-flex"
              title="Reset all progress"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={store.toggleTheme}
              className="p-2 rounded-md text-zinc-500 hover:text-[#FF5A1F] transition-colors"
              title="Toggle theme"
            >
              {store.state.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="lg:hidden micro-border-t px-2 flex gap-1 overflow-x-auto">
          {NAV_ITEMS.map(({ id, short, icon: Icon }) => {
            const active = section === id;
            return (
              <button
                key={id}
                onClick={() => setSection(id)}
                className={`flex-1 min-w-[64px] inline-flex items-center justify-center gap-1 py-2.5 text-[11px] font-medium border-b-2 transition-colors ${
                  active
                    ? 'border-[#FF5A1F] text-zinc-900 dark:text-white'
                    : 'border-transparent text-zinc-500'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#FF5A1F]' : ''}`} />
                <span>{short}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {section === 'dsa' && (
          <DsaSection
            getDsa={store.getDsa}
            setDsaStatus={store.setDsaStatus}
            toggleDsaStar={store.toggleDsaStar}
            setDsaNote={store.setDsaNote}
            custom49={store.state.custom49}
            setCustom49={store.setCustom49}
            streak={store.streak}
            todayCount={store.todayCount}
          />
        )}

        {section === 'tag' && (
          <PyqSection
            mode="tag"
            problems={TAG_PYQS}
            getPyq={store.getPyq}
            setPyqStatus={store.setPyqStatus}
            togglePyqStar={store.togglePyqStar}
            setPyqNote={store.setPyqNote}
          />
        )}

        {section === 'mock' && (
          <TagMockSection
            getPyq={store.getPyq}
            setPyqStatus={store.setPyqStatus}
            peChecklistDone={store.state.peChecklistDone}
            togglePeCheck={store.togglePeCheck}
          />
        )}

        {section === 'rounds' && (
          <JobRoundsSection
            getRound={store.getRound}
            setRoundStatus={store.setRoundStatus}
            toggleRoundTask={store.toggleRoundTask}
            updateRoundMeta={store.updateRoundMeta}
            offerTier={store.state.offerTier}
            setOfferTier={store.setOfferTier}
            onNavigate={setSection}
          />
        )}

        {section === 'guide' && (
          <GuideSection
            roadmapDone={store.state.roadmapDone}
            peChecklistDone={store.state.peChecklistDone}
            toggleRoadmap={store.toggleRoadmap}
            togglePeCheck={store.togglePeCheck}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="micro-border-t py-5 px-4 sm:px-6 text-[11px] font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>codevita.prep — TCS TAG Test, DSA 100 & Hiring Tracker</span>
          <span>Auto-saved locally in browser • Export JSON for backup</span>
        </div>
      </footer>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2 rounded-md bg-zinc-900 dark:bg-white text-white dark:text-black text-xs font-medium micro-border">
          {toast}
        </div>
      )}
    </div>
  );
}
