import { ArrowUpRight } from 'lucide-react';
import { CAMPUS_SPACES, CampusSpace } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface CampusSectionProps {
  onSelectSpace: (space: CampusSpace) => void;
}

function PavilionBlueprintGraphic() {
  return (
    <div className="w-full h-full bg-slate-50 border-b border-slate-200 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
        <span>East Courtyard Wing</span>
        <span className="tabular-nums">3 Studios · 180 sq m</span>
      </div>
      <svg
        viewBox="0 0 360 150"
        className="w-full h-36 my-2 text-emerald-900"
        aria-label="Architectural floor plan diagram of the Science, Music and Art Pavilion"
        role="img"
      >
        <rect
          x="16"
          y="16"
          width="328"
          height="118"
          rx="4"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />
        {/* Wet Science Lab */}
        <rect
          x="24"
          y="24"
          width="116"
          height="102"
          fill="#f8fafc"
          stroke="#14532d"
          strokeWidth="1.5"
        />
        <text x="34" y="44" fontSize="10" fontWeight="600" fill="#0f172a">
          01. Wet Science Lab
        </text>
        <text x="34" y="59" fontSize="8.5" fill="#475569">
          Microscopy &amp; circuits
        </text>
        <rect x="34" y="76" width="96" height="14" rx="2" fill="#e2e8f0" />
        <rect x="34" y="98" width="96" height="14" rx="2" fill="#e2e8f0" />

        {/* Ceramics & Art Atelier */}
        <rect
          x="148"
          y="24"
          width="98"
          height="102"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="1.2"
        />
        <text x="157" y="44" fontSize="10" fontWeight="600" fill="#0f172a">
          02. Kiln &amp; Art
        </text>
        <text x="157" y="59" fontSize="8.5" fill="#475569">
          North-lit easels
        </text>
        <circle cx="197" cy="92" r="18" fill="none" stroke="#14532d" strokeWidth="1.2" />
        <circle cx="197" cy="92" r="7" fill="#e2e8f0" />

        {/* Music Practice Rooms */}
        <rect
          x="254"
          y="24"
          width="82"
          height="48"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="1.2"
        />
        <text x="262" y="44" fontSize="9.5" fontWeight="600" fill="#0f172a">
          03. Strings
        </text>
        <text x="262" y="58" fontSize="8" fill="#475569">
          Acoustic suite
        </text>

        <rect
          x="254"
          y="78"
          width="82"
          height="48"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="1.2"
        />
        <text x="262" y="98" fontSize="9.5" fontWeight="600" fill="#0f172a">
          04. Piano
        </text>
        <text x="262" y="112" fontSize="8" fill="#475569">
          Ensemble room
        </text>
      </svg>
      <div className="text-xs text-slate-500">
        Acoustic timber partitions · Child-height lab benches
      </div>
    </div>
  );
}

export function CampusSection({ onSelectSpace }: CampusSectionProps) {
  return (
    <section id="campus" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-2">
            Campus &amp; Learning Architecture
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance mb-3">
            Spaces crafted for calm focus and outdoor discovery.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every room at Alderbrook opens directly onto courtyard gardens or the north woodland.
            Select any campus space below to inspect capacity and daily use.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAMPUS_SPACES.map((space) => {
            const spanClass = space.spanWide ? 'md:col-span-2' : 'md:col-span-1';
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => onSelectSpace(space)}
                className={`${spanClass} group text-left bg-white border border-slate-200 hover:border-emerald-900/40 rounded-xl overflow-hidden flex flex-col transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900`}
              >
                <div className={space.spanWide ? 'aspect-16/9 w-full overflow-hidden bg-slate-100' : 'aspect-4/3 w-full overflow-hidden bg-slate-100'}>
                  {space.isBlueprint ? (
                    <PavilionBlueprintGraphic />
                  ) : (
                    <ResilientImage
                      src={space.image || ''}
                      alt={space.imageAlt || space.title}
                      fallbackTitle={space.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span>{space.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{space.capacity}</span>
                    </div>
                    <h3 className="font-serif text-xl lg:text-2xl font-semibold text-slate-900 mb-2">
                      {space.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{space.description}</p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 group-hover:text-emerald-800">
                    <span>Inspect space details</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
