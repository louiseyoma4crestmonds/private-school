import {
  ACADEMIC_OUTCOMES,
  PARENT_TESTIMONIALS,
  SCHOOL_IMAGES,
} from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

export function LeadershipAndProofSection() {
  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16">
        {/* Top Row: Headteacher's Editorial Welcome + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <div className="aspect-3/4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 max-w-sm">
              <ResilientImage
                src={SCHOOL_IMAGES.headteacherPortrait}
                alt="Portrait of Eleanor Vance, Headteacher of Alderbrook Nursery and Primary School, standing beside library bookshelves"
                fallbackTitle="Eleanor Vance, M.Ed."
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Eleanor Vance, M.Ed. · Headteacher since 2019
            </p>
          </div>

          <div className="lg:col-span-8 max-w-prose">
            <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-3">
              From the Headteacher
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance mb-6">
              &ldquo;Childhood is not a race to the next test—it is the foundation of how a child
              learns to think.&rdquo;
            </h2>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-slate-900 first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:mt-1">
                When families walk through Alderbrook on a Tuesday morning, they often notice the
                quiet hum of our classrooms before anything else. Three-year-olds are kneading
                beeswax and counting acorns in the Garden Wing while Year 6 scholars debate
                historical sources around birch seminar tables.
              </p>
              <p>
                We deliberately keep primary classes to 18 children so every teacher knows how each
                pupil reasons, where they hesitate, and what lights up their curiosity. Strong
                academic outcomes follow naturally when high expectations are paired with emotional
                safety and daily time outdoors.
              </p>
            </div>

            {/* Adjacent Quantified Outcomes directly substantiating the academic claim */}
            <div className="mt-8 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ACADEMIC_OUTCOMES.map((item) => (
                <div key={item.metric} className="bg-white border border-slate-200 rounded-xl p-5">
                  <div className="font-serif text-3xl font-semibold text-emerald-900 tabular-nums mb-1.5">
                    {item.metric}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Parent Perspectives (Claim-to-Proof Adjacency, Clean Hairline Cards) */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-2">
                Parent Perspectives
              </p>
              <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-slate-900">
                Trusted by families across Boulder and the Front Range.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.parentName}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-4 border-t border-slate-200 space-y-1">
                  <div className="text-sm font-semibold text-slate-900">{item.parentName}</div>
                  <div className="text-xs text-slate-500">{item.roleDetail}</div>
                  <div className="text-xs font-medium text-emerald-900 pt-1">{item.outcome}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
