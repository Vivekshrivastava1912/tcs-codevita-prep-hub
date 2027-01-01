import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  Check,
  Code2,
  Compass,
  MessageSquare,
  Terminal,
} from 'lucide-react';
import {
  CODE_TEMPLATES,
  EXAM_PATTERN_SPECS,
  INTERVIEW_CHEATSHEET,
  PE_CHECKLIST,
  ROADMAP_WEEKS,
  SELECTION_PIPELINE,
  TOPIC_WEIGHTAGE,
  VERDICT_GUIDE,
} from '../data/guideData';
import { CodeBlock } from './CodeBlock';

interface GuideSectionProps {
  roadmapDone: Record<string, boolean>;
  peChecklistDone: Record<string, boolean>;
  toggleRoadmap: (id: string) => void;
  togglePeCheck: (id: string) => void;
}

const accentBorder: Record<string, string> = {
  cyan: 'border-t-cyan-500',
  indigo: 'border-t-indigo-500',
  rose: 'border-t-rose-500',
  amber: 'border-t-amber-500',
  emerald: 'border-t-emerald-500',
  violet: 'border-t-violet-500',
};

export function GuideSection({
  roadmapDone,
  peChecklistDone,
  toggleRoadmap,
  togglePeCheck,
}: GuideSectionProps) {
  const [selectedTpl, setSelectedTpl] = useState(CODE_TEMPLATES[0].id);
  const [tplLang, setTplLang] = useState<'python' | 'cpp' | 'java'>('python');

  const activeTemplate = CODE_TEMPLATES.find((t) => t.id === selectedTpl) ?? CODE_TEMPLATES[0];

  const totalRoadmap = ROADMAP_WEEKS.reduce((acc, w) => acc + w.items.length, 0);
  const doneRoadmap = ROADMAP_WEEKS.reduce(
    (acc, w) => acc + w.items.filter((i) => roadmapDone[i.id]).length,
    0
  );
  const peDoneCount = PE_CHECKLIST.filter((c) => peChecklistDone[c.id]).length;

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="rounded-2xl p-6 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="relative space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
            <Compass className="w-3.5 h-3.5" />
            Sab Kuch Jo Chahiye • End-to-End CodeVita Playbook
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
            TCS CodeVita + TAG Test Master Guide
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Everything from registration to Ninja / Digital / Prime offers: round-by-round flow, topic weightage, Presentation Error fixes, copy-ready templates (Python / C++ / Java), a 4-week interactive roadmap, and interview prep.
          </p>
        </div>

        {/* Quick Specs */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
          {EXAM_PATTERN_SPECS.map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-3 bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700"
            >
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{s.label}</div>
              <div className="text-sm font-display font-bold text-slate-900 dark:text-white mt-0.5">
                {s.value}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">{s.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* End-to-End Pipeline */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-cyan-500" />
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            Complete Selection & Hiring Pipeline
          </h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SELECTION_PIPELINE.map((stage) => (
            <div
              key={stage.step}
              className={`rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 border-t-4 ${accentBorder[stage.accent]} flex flex-col gap-3`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-400">STEP {stage.step}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300">
                  {stage.badge}
                </span>
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-900 dark:text-white">{stage.title}</h4>
                <div className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 mt-0.5">
                  {stage.mode}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {stage.summary}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-obsidian-800 mt-auto">
                {stage.details.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-cyan-500">▸</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Topic Weightage + Verdict Decoder */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Historical Topic Weightage
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Approximate share of CodeVita Round 1 questions based on Season 8–12 community analysis.
          </p>
          <div className="space-y-3.5">
            {TOPIC_WEIGHTAGE.map((item) => (
              <div key={item.topic} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">{item.topic}</span>
                  <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
                    ~{item.pct}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-obsidian-800 overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct * 3.2}%` }} />
                </div>
                <div className="text-[11px] text-slate-400">e.g. {item.examples}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              CodeVita Judge Verdict Decoder
            </h3>
          </div>
          <div className="space-y-2.5">
            {VERDICT_GUIDE.map((v) => (
              <div
                key={v.code}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700"
              >
                <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border shrink-0 ${v.color}`}>
                  {v.code}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">{v.name}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {v.meaning}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Presentation Error Pre-Submit Checklist */}
      <section className="rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Pre-Submit & Presentation Error Survival Checklist
            </h3>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/25">
            {peDoneCount}/{PE_CHECKLIST.length} checked
          </span>
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {PE_CHECKLIST.map((item) => {
            const done = !!peChecklistDone[item.id];
            return (
              <button
                key={item.id}
                onClick={() => togglePeCheck(item.id)}
                className={`text-left flex items-start gap-3 p-3 rounded-xl border transition-all ${
                  done
                    ? 'bg-emerald-500/5 border-emerald-500/40'
                    : 'bg-slate-50 dark:bg-obsidian-850 border-slate-200 dark:border-obsidian-700 hover:border-amber-500/40'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                    done
                      ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                      : 'border-slate-300 dark:border-obsidian-600'
                  }`}
                >
                  {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <span className={`text-xs sm:text-sm ${done ? 'line-through text-slate-500' : 'text-slate-700 dark:text-slate-200'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Template Vault */}
      <section className="rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-500" />
            <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
              Ready-to-Use Algorithm Template Vault
            </h3>
          </div>
          <div className="inline-flex rounded-lg p-1 bg-slate-100 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700">
            {(['python', 'cpp', 'java'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setTplLang(l)}
                className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors ${
                  tplLang === l
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {l === 'python' ? 'Python 3' : l === 'cpp' ? 'C++17' : 'Java'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CODE_TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTpl(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                selectedTpl === t.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent'
                  : 'bg-slate-50 dark:bg-obsidian-850 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-obsidian-700 hover:border-cyan-500/50'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {activeTemplate.description}
        </p>

        <CodeBlock
          code={activeTemplate[tplLang]}
          label={`${activeTemplate.title} — ${tplLang.toUpperCase()}`}
        />
      </section>

      {/* 4-Week Interactive Roadmap */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-500" />
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
              4-Week CodeVita + TAG Prep Roadmap
            </h3>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25">
            {doneRoadmap}/{totalRoadmap} milestones done
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {ROADMAP_WEEKS.map((w) => (
            <div
              key={w.week}
              className="rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-3"
            >
              <div>
                <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                  {w.week.toUpperCase()}
                </span>
                <h4 className="text-base font-display font-bold text-slate-900 dark:text-white">
                  {w.focus}
                </h4>
              </div>
              <div className="space-y-2">
                {w.items.map((item) => {
                  const done = !!roadmapDone[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleRoadmap(item.id)}
                      className={`w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl border transition-colors ${
                        done
                          ? 'bg-emerald-500/5 border-emerald-500/35'
                          : 'bg-slate-50 dark:bg-obsidian-850 border-slate-200 dark:border-obsidian-700 hover:border-cyan-500/40'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                          done
                            ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                            : 'border-slate-300 dark:border-obsidian-600'
                        }`}
                      >
                        {done && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className={`text-xs leading-relaxed ${done ? 'line-through text-slate-500' : 'text-slate-700 dark:text-slate-200'}`}>
                        {item.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TR / MR / HR Interview Cheat Sheet */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-violet-500" />
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            Post-TAG Interview Cheat Sheet (TR / MR / HR)
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {INTERVIEW_CHEATSHEET.map((block) => (
            <div
              key={block.category}
              className="rounded-2xl p-5 bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-obsidian-700 space-y-3"
            >
              <h4 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                {block.category}
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {block.questions.map((q, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-violet-500">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
