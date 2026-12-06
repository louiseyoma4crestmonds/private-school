import { useState } from 'react';
import { CURRICULUM_STAGES, StageId } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

export function CurriculumSection() {
  const [activeStageId, setActiveStageId] = useState<StageId>('nursery');
  const activeStage =
    CURRICULUM_STAGES.find((stage) => stage.id === activeStageId) ?? CURRICULUM_STAGES[0];

  return (
    <section id="curriculum" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header + Interactive Stage Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-2">
              Academic &amp; Early Years Pathway
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              Three developmental stages, one continuous learning thread.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select school stage"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {CURRICULUM_STAGES.map((stage) => {
              const isSelected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageId(stage.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Content Panel */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Overview & Numbered Pillars */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                  <span>{activeStage.ageRange}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStage.ratio}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStage.classSize}</span>
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-slate-900 text-balance mb-4">
                  {activeStage.headline}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  {activeStage.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                {activeStage.pillars.map((pillar) => (
                  <div key={pillar.number} className="space-y-2">
                    <div className="font-serif text-sm font-semibold text-emerald-900 tabular-nums">
                      {pillar.number}
                    </div>
                    <h4 className="text-base font-semibold text-slate-900 leading-snug">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Stage Photography + Daily Rhythm Timetable */}
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-4/3 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={activeStage.image}
                  alt={activeStage.imageAlt}
                  fallbackTitle={activeStage.label}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-3">
                  Typical Daily Rhythm
                </h4>
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {activeStage.dailyRhythm.map((slot) => (
                    <div
                      key={slot.time}
                      className="py-2.5 flex items-baseline gap-4 text-sm"
                    >
                      <span className="font-mono text-xs font-semibold text-emerald-900 tabular-nums shrink-0 w-12">
                        {slot.time}
                      </span>
                      <div className="min-w-0">
                        <span className="font-medium text-slate-900">{slot.activity}</span>
                        <span className="text-slate-500"> — {slot.notes}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
