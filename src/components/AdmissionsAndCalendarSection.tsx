import { useState } from 'react';
import {
  ADMISSIONS_STEPS,
  FEE_SCHEDULES,
  StageId,
  TERM_DATES_2026_2027,
} from '../data/schoolData';

interface AdmissionsAndCalendarSectionProps {
  onBookTourWithStage: (stageLabel: string) => void;
}

export function AdmissionsAndCalendarSection({
  onBookTourWithStage,
}: AdmissionsAndCalendarSectionProps) {
  const [infoTab, setInfoTab] = useState<'admissions' | 'calendar'>('admissions');
  const [selectedFeeStage, setSelectedFeeStage] = useState<StageId>('nursery');
  const [selectedScheduleId, setSelectedScheduleId] = useState<'morning' | 'core' | 'extended'>(
    'core'
  );
  const [hasSiblingDiscount, setHasSiblingDiscount] = useState(false);

  const stageFeeData =
    FEE_SCHEDULES.find((item) => item.stageId === selectedFeeStage) ?? FEE_SCHEDULES[0];

  const activeSchedule =
    stageFeeData.schedules.find((s) => s.id === selectedScheduleId) ?? stageFeeData.schedules[0];

  const finalTermFee = hasSiblingDiscount
    ? Math.round(activeSchedule.termFee * 0.9)
    : activeSchedule.termFee;

  const handleStageChange = (stageId: StageId) => {
    setSelectedFeeStage(stageId);
    const nextStage = FEE_SCHEDULES.find((item) => item.stageId === stageId);
    if (nextStage && !nextStage.schedules.some((s) => s.id === selectedScheduleId)) {
      setSelectedScheduleId('core');
    }
  };

  return (
    <section id="admissions" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div id="calendar" className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Cols: Admissions Process & 2026-2027 Term Dates Switcher */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-2">
                  Admissions &amp; Academic Calendar
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
                  Transparent entry and term dates.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Admissions and calendar views"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={infoTab === 'admissions'}
                  onClick={() => setInfoTab('admissions')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    infoTab === 'admissions'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Admissions Process
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={infoTab === 'calendar'}
                  onClick={() => setInfoTab('calendar')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    infoTab === 'calendar'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Term Dates 2026–2027
                </button>
              </div>
            </div>

            {infoTab === 'admissions' ? (
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {ADMISSIONS_STEPS.map((step) => (
                  <div key={step.number} className="py-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
                    <div className="sm:w-44 shrink-0">
                      <div className="font-serif text-lg font-semibold text-emerald-900 tabular-nums">
                        {step.number}
                      </div>
                      <div className="text-xs font-medium text-slate-500 mt-1">
                        {step.timeframe}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                        <th className="py-3.5 px-4">Term</th>
                        <th className="py-3.5 px-4">Term Starts</th>
                        <th className="py-3.5 px-4">Half-Term Break</th>
                        <th className="py-3.5 px-4">Term Ends</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm text-slate-700 tabular-nums">
                      {TERM_DATES_2026_2027.map((row) => (
                        <tr key={row.term}>
                          <td className="py-4 px-4 font-semibold text-slate-900">
                            <div>{row.term}</div>
                            <div className="text-xs font-normal text-slate-500 mt-0.5">
                              Staff INSET: {row.insetDays}
                            </div>
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">{row.starts}</td>
                          <td className="py-4 px-4 whitespace-nowrap">{row.halfTerm}</td>
                          <td className="py-4 px-4 whitespace-nowrap">{row.ends}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <p className="text-xs text-slate-500 leading-relaxed">
              In-year places occasionally arise across Key Stages 1 and 2. Contact our Registrar on{' '}
              <span className="font-medium text-slate-700 tabular-nums">(303) 555-0194</span>{' '}
              for immediate availability.
            </p>
          </div>

          {/* Right 5 Cols: Interactive Tuition & Wrap-Around Estimator */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-1.5">
                2026–2027 Tuition Guide
              </p>
              <h3 className="font-serif text-2xl font-semibold text-slate-900">
                Termly Fee Estimator
              </h3>
            </div>

            {/* Stage Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-700">
                1. Select Year Group
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 rounded-lg">
                {FEE_SCHEDULES.map((item) => {
                  const active = item.stageId === selectedFeeStage;
                  return (
                    <button
                      key={item.stageId}
                      type="button"
                      onClick={() => handleStageChange(item.stageId)}
                      className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item.stageName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Schedule Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-700">
                2. Select Daily Hours
              </span>
              <div className="space-y-2">
                {stageFeeData.schedules.map((sched) => {
                  const isActive = sched.id === activeSchedule.id;
                  return (
                    <button
                      key={sched.id}
                      type="button"
                      onClick={() => setSelectedScheduleId(sched.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                        isActive
                          ? 'bg-white border-emerald-900 text-slate-900'
                          : 'bg-white/60 border-slate-200 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold">{sched.label}</div>
                        <div className="text-xs text-slate-500 tabular-nums">{sched.hours}</div>
                      </div>
                      <div className="font-serif text-base font-semibold text-slate-900 tabular-nums">
                        ${sched.termFee.toLocaleString()}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sibling Toggle */}
            <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
              <span className="text-sm text-slate-700">Apply 10% younger sibling remission</span>
              <input
                type="checkbox"
                checked={hasSiblingDiscount}
                onChange={(e) => setHasSiblingDiscount(e.target.checked)}
                className="w-4 h-4 accent-emerald-900 rounded cursor-pointer"
              />
            </label>

            {/* Computed Summary */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-slate-600">
                  Estimated Fee per Term
                </span>
                <span className="font-serif text-3xl font-semibold text-slate-900 tabular-nums">
                  ${finalTermFee.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeSchedule.includes}.
                {stageFeeData.fundingNote ? ` ${stageFeeData.fundingNote}` : ''}
              </p>

              <button
                type="button"
                onClick={() => onBookTourWithStage(stageFeeData.stageName)}
                className="w-full mt-2 py-3 px-4 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                Enquire for {stageFeeData.stageName}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
