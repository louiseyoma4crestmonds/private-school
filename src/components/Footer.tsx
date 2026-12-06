export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-slate-800">
                <img
                  src="/assets/aistudio/Screenshot_From_2026-12-06_13-54-32_6bba3674.png"
                  alt="Alderbrook Nursery & Primary School crest"
                  className="w-full h-full object-cover scale-[1.04]"
                />
              </span>
              <div className="font-serif text-xl font-semibold text-white">
                Alderbrook Nursery &amp; Primary School
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Co-educational independent nursery and primary school for ages 3 to 11. 1420
              Alderbrook Trail, Boulder, CO 80302.
            </p>
            <p className="text-xs text-slate-400 tabular-nums">
              Admissions &amp; Main Office: (303) 555-0194 · Mon–Fri 8:00 AM – 5:30 PM
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Explore
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#curriculum" className="hover:text-white transition-colors">
                  Curriculum &amp; Stages
                </a>
              </li>
              <li>
                <a href="#campus" className="hover:text-white transition-colors">
                  Campus &amp; Woodland
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-white transition-colors">
                  Admissions &amp; Fees
                </a>
              </li>
              <li>
                <a href="#calendar" className="hover:text-white transition-colors">
                  Term Dates 2026–2027
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Safeguarding &amp; Governance
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Alderbrook School is committed to safeguarding and promoting the welfare of every
              child. Designated Safeguarding Lead: Eleanor Vance, M.Ed. Accredited by the
              Association of Colorado Independent Schools (ACIS).
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Alderbrook Nursery &amp; Primary School. All rights reserved.</p>
          <p>Boulder, Colorado · Licensed Early Childhood &amp; Primary Campus</p>
        </div>
      </div>
    </footer>
  );
}
