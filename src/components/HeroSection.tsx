import { ArrowRight, FileText } from 'lucide-react';
import { KEY_FACTS, SCHOOL_IMAGES } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookTour: () => void;
  onOpenProspectus: () => void;
}

export function HeroSection({ onBookTour, onOpenProspectus }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Split with items-stretch for equal visual weight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-4">
              Ages 3–11 · Nursery, Kindergarten &amp; Primary · Boulder, Colorado
            </p>

            <h1
              className="font-serif font-semibold tracking-tight text-slate-900 text-balance leading-[1.08] mb-6"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
            >
              Where early curiosity grows into lifelong confidence.
            </h1>

            <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              Alderbrook is an independent co-educational nursery and primary school uniting calm,
              small-group phonics and mastery mathematics with weekly woodland discovery across
              3.5 acres of oak grounds.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookTour}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
              >
                <span>Book a Campus Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenProspectus}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <FileText className="w-4 h-4 text-emerald-900" />
                <span>2026–2027 Prospectus</span>
              </button>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Classroom Photograph */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={SCHOOL_IMAGES.heroClassroom}
                alt="Alderbrook primary school teacher guiding young children with wooden math blocks and books in a sunlit classroom"
                fallbackTitle="Alderbrook Primary Classroom"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational & Key Fact Strip directly below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <div className="font-serif text-2xl lg:text-3xl font-semibold text-slate-900 tabular-nums">
                {fact.value}
              </div>
              <div className="text-sm font-semibold text-slate-800">{fact.label}</div>
              <p className="text-xs text-slate-500 leading-relaxed">{fact.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
