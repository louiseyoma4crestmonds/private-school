import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookTour: () => void;
}

const NAV_LINKS = [
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Campus', href: '#campus' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Calendar', href: '#calendar' },
  { label: 'News', href: '#news' },
];

export function Header({ onBookTour }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: School Crest & Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-serif text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-900 rounded-sm"
        >
          <span className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-slate-100">
            <img
              src="/assets/aistudio/Screenshot_From_2026-12-06_13-54-32_6bba3674.png"
              alt="Alderbrook Nursery & Primary School crest"
              className="w-full h-full object-cover scale-[1.04]"
            />
          </span>
          <span>Alderbrook</span>
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-slate-900 underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-900 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu button on <md) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTour}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
          >
            Book a Tour
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleMobileNav(item.href);
              }}
              className="block py-2.5 text-base font-medium text-slate-700 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookTour();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
            >
              Book a Tour
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
