import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Code2,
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
    <div className="space-y-10">
      {/* Header */}
      <div className="pb-6 micro-border-b space-y-5">
        <div className="space-y-2 max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF5A1F]">
            Complete Playbook
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-900 dark:text-white">
            TCS CodeVita & TAG Test Field Guide
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Exam format, selection stages, historical topic distribution, judge verdicts, pre-submit checklist, reusable algorithm templates (Python, C++, Java), 4-week study plan, and interview reference.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {EXAM_PATTERN_SPECS.map((s) => (
            <div
              key={s.label}
              className="rounded-lg p-3.5 bg-white dark:bg-[#0A0A0A] micro-border"
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                {s.label}
              </div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-white mt-1">
                {s.value}
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">{s.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline Overview */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-zinc-900 dark:text-white">
            Selection & Hiring Pipeline
          </h2>
          <span className="text-[11px] font-mono text-zinc-500">6 stages</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SELECTION_PIPELINE.map((stage) => (
            <div
              key={stage.step}
              className="rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border flex flex-col gap-3"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                <span className="text-[#FF5A1F]">Stage {stage.step}</span>
                <span className="text-zinc-500">{stage.badge}</span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                  {stage.title}
                </h3>
                <div className="text-[11px] font-mono text-zinc-500 mt-0.5">{stage.mode}</div>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {stage.summary}
              </p>
              <ul className="space-y-1.5 text-xs text-zinc-500 pt-3 micro-border-t mt-auto">
                {stage.details.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#FF5A1F] font-mono">–</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Weightage + Verdict Decoder */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border space-y-4">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
            Historical Topic Weightage
          </h2>
          <p className="text-xs text-zinc-500">
            Estimated share of Round 1 questions across Season 8–12 community archives.
          </p>
          <div className="space-y-3.5 pt-1">
            {TOPIC_WEIGHTAGE.map((item) => (
              <div key={item.topic} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">{item.topic}</span>
                  <span className="font-mono text-[#FF5A1F]">~{item.pct}%</span>
                </div>
                <div className="h-[3px] bg-zinc-200 dark:bg-white/[0.08] overflow-hidden">
                  <div
                    className="h-full bg-[#FF5A1F]"
                    style={{ width: `${Math.min(100, item.pct * 3.2)}%` }}
                  />
                </div>
                <div className="text-[11px] text-zinc-500">{item.examples}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border space-y-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#FF5A1F]" />
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              Judge Verdict Decoder
            </h2>
          </div>
          <div className="micro-divide-y">
            {VERDICT_GUIDE.map((v) => (
              <div key={v.code} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                <span
                  className={`font-mono text-[11px] font-semibold w-10 shrink-0 ${
                    v.code === 'AC' || v.code === 'PE' ? 'text-[#FF5A1F]' : 'text-zinc-500 dark:text-zinc-300'
                  }`}
                >
                  {v.code}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {v.name}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                    {v.meaning}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Presentation Error Checklist */}
      <section className="rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#FF5A1F]" />
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              Pre-Submit & Presentation Error Checklist
            </h2>
          </div>
          <span className="font-mono text-xs text-[#FF5A1F]">
            {peDoneCount}/{PE_CHECKLIST.length} checked
          </span>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {PE_CHECKLIST.map((item) => {
            const done = !!peChecklistDone[item.id];
            return (
              <button
                key={item.id}
                onClick={() => togglePeCheck(item.id)}
                className="text-left flex items-start gap-3 p-3 rounded-md bg-zinc-50 dark:bg-[#101010] hover:bg-zinc-100 dark:hover:bg-[#151515] transition-colors micro-border"
              >
                <span
                  className={`w-4 h-4 rounded shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                    done ? 'bg-[#FF5A1F] text-black' : 'micro-border bg-white dark:bg-black'
                  }`}
                >
                  {done && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span
                  className={`text-xs sm:text-sm ${
                    done ? 'line-through text-zinc-500' : 'text-zinc-800 dark:text-zinc-200'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Template Vault */}
      <section className="rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#FF5A1F]" />
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              Algorithm Template Library
            </h2>
          </div>
          <div className="inline-flex items-center gap-4">
            {(['python', 'cpp', 'java'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setTplLang(l)}
                className={`pb-1 text-xs font-mono transition-colors border-b-2 ${
                  tplLang === l
                    ? 'border-[#FF5A1F] text-zinc-900 dark:text-white font-semibold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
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
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors micro-border ${
                selectedTpl === t.id
                  ? 'bg-[#FF5A1F] text-black font-semibold'
                  : 'bg-zinc-50 dark:bg-[#111111] text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400">{activeTemplate.description}</p>

        <CodeBlock
          code={activeTemplate[tplLang]}
          label={`${activeTemplate.title} — ${tplLang.toUpperCase()}`}
        />
      </section>

      {/* 4-Week Roadmap */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-zinc-900 dark:text-white">
            4-Week Study Roadmap
          </h2>
          <span className="font-mono text-xs text-[#FF5A1F]">
            {doneRoadmap}/{totalRoadmap} milestones
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-3.5">
          {ROADMAP_WEEKS.map((w) => (
            <div
              key={w.week}
              className="rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border space-y-3"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF5A1F]">
                  {w.week}
                </span>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mt-0.5">
                  {w.focus}
                </h3>
              </div>
              <div className="micro-divide-y">
                {w.items.map((item) => {
                  const done = !!roadmapDone[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleRoadmap(item.id)}
                      className="w-full text-left flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0 transition-colors"
                    >
                      <span
                        className={`w-4 h-4 rounded shrink-0 mt-0.5 flex items-center justify-center ${
                          done ? 'bg-[#FF5A1F] text-black' : 'micro-border'
                        }`}
                      >
                        {done && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span
                        className={`text-xs leading-relaxed ${
                          done ? 'line-through text-zinc-500' : 'text-zinc-700 dark:text-zinc-300'
                        }`}
                      >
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

      {/* Interview Cheat Sheet */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#FF5A1F]" />
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-zinc-900 dark:text-white">
            Post-TAG Interview Notes (TR / MR / HR)
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-3.5">
          {INTERVIEW_CHEATSHEET.map((block) => (
            <div
              key={block.category}
              className="rounded-lg p-5 bg-white dark:bg-[#0A0A0A] micro-border space-y-3"
            >
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                {block.category}
              </h3>
              <ul className="space-y-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {block.questions.map((q, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#FF5A1F] font-mono">–</span>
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
