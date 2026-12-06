import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CampusSpace, CURRICULUM_STAGES, NewsItem } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface ModalWrapperProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function ModalWrapper({ onClose, title, children }: ModalWrapperProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

interface SpaceDetailModalProps {
  space: CampusSpace | null;
  onClose: () => void;
  onBookTour: () => void;
}

export function SpaceDetailModal({ space, onClose, onBookTour }: SpaceDetailModalProps) {
  if (!space) return null;

  return (
    <ModalWrapper onClose={onClose} title={space.title}>
      <div className="p-6 lg:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-900 mb-1">
              {space.subtitle} · {space.capacity}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-slate-900">{space.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {space.image && (
          <div className="aspect-16/9 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <ResilientImage
              src={space.image}
              alt={space.imageAlt || space.title}
              fallbackTitle={space.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <p className="text-sm text-slate-600 leading-relaxed">{space.description}</p>

        <div className="border-t border-slate-200 pt-5 space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Facility Highlights
          </h4>
          <ul className="space-y-2 text-sm text-slate-700">
            {space.highlights.map((highlight) => (
              <li key={highlight} className="flex items-baseline gap-2.5">
                <span className="text-emerald-900 font-semibold">—</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 tabular-nums">{space.surfaceArea}</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookTour();
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
          >
            See this space on a tour
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}

interface NewsDetailModalProps {
  item: NewsItem | null;
  onClose: () => void;
  onReserveOpenMorning: (tourDateValue: string) => void;
}

export function NewsDetailModal({
  item,
  onClose,
  onReserveOpenMorning,
}: NewsDetailModalProps) {
  if (!item) return null;

  return (
    <ModalWrapper onClose={onClose} title={item.title}>
      <div className="p-6 lg:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
              <span className="font-semibold text-emerald-900">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{item.date}</span>
              <span aria-hidden="true">·</span>
              <span>{item.location}</span>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-slate-900 text-balance">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-200">
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
          {item.isOpenMorning && item.tourDateValue && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onReserveOpenMorning(item.tourDateValue || '');
              }}
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
            >
              Reserve Open Morning Place
            </button>
          )}
        </div>
      </div>
    </ModalWrapper>
  );
}

interface ProspectusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTour: () => void;
}

export function ProspectusModal({ isOpen, onClose, onBookTour }: ProspectusModalProps) {
  if (!isOpen) return null;

  return (
    <ModalWrapper onClose={onClose} title="Alderbrook 2026–2027 Prospectus Summary">
      <div className="p-6 lg:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-slate-100">
              <img
                src="/assets/aistudio/Screenshot_From_2026-12-06_13-54-32_6bba3674.png"
                alt="Alderbrook Nursery & Primary School crest"
                className="w-full h-full object-cover scale-[1.04]"
              />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900 mb-1">
                Academic Year 2026–2027
              </p>
              <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-slate-900">
                Alderbrook School Prospectus
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close prospectus"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Alderbrook welcomes boys and girls aged 3 to 11 into a close-knit community of 160
          pupils. Below is a concise summary of our developmental stages, hours, and wrap-around
          provision.
        </p>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {CURRICULUM_STAGES.map((stage) => (
            <div key={stage.id} className="py-4 space-y-1">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="font-serif text-lg font-semibold text-slate-900">{stage.label}</h4>
                <span className="text-xs font-medium text-emerald-900 tabular-nums">
                  {stage.classSize}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{stage.overview}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-600 space-y-1">
          <div className="font-semibold text-slate-900">Extended School Hours &amp; Dining</div>
          <p>
            Breakfast club opens at 07:45; twilight studio closes at 18:00. All hot lunches are
            cooked from scratch daily on site using seasonal ingredients, with vegetarian and
            allergen-safe menus accommodated as standard.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Summary</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBookTour();
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
          >
            Book a Campus Tour
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
