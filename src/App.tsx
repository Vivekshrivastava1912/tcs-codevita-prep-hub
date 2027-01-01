import { useRef, useState } from 'react';
import {
  BookOpen,
  Code2,
  Compass,
  Download,
  ListChecks,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Trophy,
  Upload,
} from 'lucide-react';
import { CODEVITA_PYQS } from './data/codevitaPyqs';
import { DSA_QUESTIONS } from './data/dsaQuestions';
import { TAG_PYQS } from './data/tagPyqs';
import { DsaSection } from './components/DsaSection';
import { GuideSection } from './components/GuideSection';
import { PyqSection } from './components/PyqSection';
import { usePrepStore } from './hooks/usePrepStore';
import { SectionId } from './types';

const NAV_ITEMS: Array<{ id: SectionId; label: string; short: string; icon: typeof ListChecks }> = [
  { id: 'dsa', label: '100 DSA Sheet', short: 'DSA', icon: ListChecks },
  { id: 'codevita', label: 'CodeVita PYQs', short: 'PYQs', icon: Trophy },
  { id: 'tag', label: 'TAG Test Lab', short: 'TAG', icon: ShieldCheck },
  { id: 'guide', label: 'Master Guide', short: 'Guide', icon: Compass },
];

export default function App() {
  const [section, setSection] = useState<SectionId>('dsa');
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const store = usePrepStore();

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const dsaSolved = DSA_QUESTIONS.filter(
    (q) => !q.isMissingSlot && store.getDsa(q.no).status === 'solved'
  ).length;
  const cvSolved = CODEVITA_PYQS.filter((p) => store.getPyq(p.id).status === 'solved').length;
  const tagSolved = TAG_PYQS.filter((p) => store.getPyq(p.id).status === 'solved').length;

  const badgeCounts: Record<SectionId, string> = {
    dsa: `${dsaSolved}/99`,
    codevita: `${cvSolved}/${CODEVITA_PYQS.length}`,
    tag: `${tagSolved}/${TAG_PYQS.length}`,
    guide: 'Playbook',
  };

  const handleExport = () => {
    const blob = new Blob([store.exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codevita-forge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Progress backup exported as JSON.');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = store.importJson(String(reader.result ?? ''));
      if (res.ok) notify('Progress restored successfully!');
      else notify(res.error ?? 'Failed to import backup.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset ALL saved progress, notes, and checklists? Export a backup first if needed.')) {
      store.resetAll();
      notify('All progress reset.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-obsidian-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-obsidian-800 bg-white/90 dark:bg-obsidian-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-base sm:text-lg leading-none tracking-tight truncate">
                CodeVita <span className="text-cyan-500">Forge</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate hidden sm:block">
                100 DSA Tracker • PYQs • TAG Lab • Guide
              </div>
            </div>
          </div>

          {/* Desktop 4-Section Nav */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-800">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = section === id;
              return (
                <button
                  key={id}
                  onClick={() => setSection(id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? 'bg-white dark:bg-obsidian-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-cyan-500' : ''}`} />
                  <span>{label}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                      active
                        ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        : 'bg-slate-200/70 dark:bg-obsidian-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {badgeCounts[id]}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Utility Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImport}
            />
            <button
              onClick={handleExport}
              className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-800 text-slate-600 dark:text-slate-300 hover:text-cyan-500 hover:border-cyan-500/40 transition-colors"
              title="Export progress JSON"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-800 text-slate-600 dark:text-slate-300 hover:text-cyan-500 hover:border-cyan-500/40 transition-colors"
              title="Import progress JSON"
            >
              <Upload className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-800 text-slate-600 dark:text-slate-300 hover:text-rose-500 hover:border-rose-500/40 transition-colors hidden sm:inline-flex"
              title="Reset all progress"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={store.toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-800 text-slate-600 dark:text-slate-300 hover:text-amber-500 hover:border-amber-500/40 transition-colors"
              title="Toggle dark/light mode"
            >
              {store.state.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet 4-Section Nav */}
        <div className="lg:hidden border-t border-slate-200 dark:border-obsidian-800 px-3 py-2 flex gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map(({ id, short, icon: Icon }) => {
            const active = section === id;
            return (
              <button
                key={id}
                onClick={() => setSection(id)}
                className={`flex-1 min-w-[78px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  active
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-100 dark:bg-obsidian-900 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{short}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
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

        {section === 'codevita' && (
          <PyqSection
            mode="codevita"
            problems={CODEVITA_PYQS}
            getPyq={store.getPyq}
            setPyqStatus={store.setPyqStatus}
            togglePyqStar={store.togglePyqStar}
            setPyqNote={store.setPyqNote}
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
      <footer className="border-t border-slate-200 dark:border-obsidian-800 py-5 px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
            <span>
              <strong>CodeVita Forge</strong> — Built for TCS CodeVita & TAG Test preparation.
            </span>
          </div>
          <span>All progress & notes auto-save locally in your browser (use Export JSON to back up).</span>
        </div>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold shadow-xl border border-slate-700 dark:border-slate-200">
          {toast}
        </div>
      )}
    </div>
  );
}
