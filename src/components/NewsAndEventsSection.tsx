import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NEWS_ITEMS, NewsCategory, NewsItem } from '../data/schoolData';

interface NewsAndEventsSectionProps {
  onSelectNews: (item: NewsItem) => void;
}

const CATEGORIES: NewsCategory[] = ['All', 'Open Mornings', 'Academic', 'Community'];

export function NewsAndEventsSection({ onSelectNews }: NewsAndEventsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="news" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-2">
              School Dispatches &amp; Open Mornings
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">
              Life at Alderbrook this term.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter school news and events"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 lg:p-7 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-emerald-900">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>

                <h3 className="font-serif text-xl lg:text-2xl font-semibold text-slate-900 mb-2.5 text-balance">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onSelectNews(item)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-800 cursor-pointer"
                >
                  <span>{item.isOpenMorning ? 'Read details & reserve place' : 'Read full dispatch'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
