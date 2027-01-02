import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Award, Search, SlidersHorizontal, X } from 'lucide-react';
import CatalogCard from '../components/CatalogCard';
import CatalogCardSkeleton from '../components/CatalogCardSkeleton';
import { categories, ageGroups, states } from '../data/schemes';
import {
  isScholarshipItem,
  sortCatalogItems,
  useSchemeCatalog,
} from '../data/schemeCatalog';
import { useBookmarks } from '../utils/bookmarks';
import { useLanguage } from '../context/LanguageContext';

const TYPE_TABS = [
  { id: 'programs', label: 'Schemes & Support' },
  { id: 'loans', label: 'Loans & Subsidies' },
  { id: 'saved', label: 'Saved' },
];

const LOAN_TYPES = new Set(['Loan', 'Subsidy', 'Subsidy + Loan', 'Financial / Loan']);

export default function Schemes() {
  const { t } = useLanguage();
  const { schemes, loading, error } = useSchemeCatalog();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(() => {
    const requestedTab = searchParams.get('tab');
    return TYPE_TABS.some((tab) => tab.id === requestedTab) ? requestedTab : 'programs';
  });
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('category') || '');
  const [selectedState, setSelectedState] = useState(() => searchParams.get('state') || '');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState(() => searchParams.get('age') || '');
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const requestedTab = searchParams.get('tab');
    const paramQ = searchParams.get('q');
    const paramState = searchParams.get('state');
    const paramAge = searchParams.get('age');
    if (paramCat !== null) setSelectedCategory(paramCat);
    if (requestedTab !== null) {
      setActiveTab(TYPE_TABS.some((tab) => tab.id === requestedTab) ? requestedTab : 'programs');
    }
    if (paramQ !== null) setSearchQuery(paramQ);
    if (paramState !== null) setSelectedState(paramState);
    if (paramAge !== null) setSelectedAgeGroup(paramAge);
    setCurrentPage(1);
  }, [searchParams]);

  const matchesTab = (item, tabId) => {
    switch (tabId) {
      case 'loans':
        return LOAN_TYPES.has(item.type);
      case 'programs':
        return !isScholarshipItem(item) && !LOAN_TYPES.has(item.type);
      case 'saved':
        return isBookmarked(item.id);
      default:
        return !isScholarshipItem(item);
    }
  };

  const tabCounts = useMemo(() => {
    const counts = {};
    for (const tab of TYPE_TABS) {
      counts[tab.id] = schemes.filter((item) => matchesTab(item, tab.id)).length;
    }
    return counts;
  }, [schemes, bookmarks]);

  const availableStates = useMemo(
    () => [
      ...new Set([
        ...states,
        ...schemes.map((scheme) => scheme.state).filter(Boolean),
      ]),
    ],
    [schemes]
  );

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = schemes.filter((scheme) => {
      if (!matchesTab(scheme, activeTab)) return false;
      if (selectedCategory && scheme.canonicalCategory !== selectedCategory) return false;
      if (
        selectedState &&
        scheme.state !== selectedState &&
        !(scheme.state || '').toLowerCase().includes(selectedState.toLowerCase()) &&
        scheme.state !== 'All India'
      ) {
        return false;
      }
      if (selectedAgeGroup && !(scheme.ageBuckets || []).includes(selectedAgeGroup)) {
        return false;
      }
      if (q) {
        const searchText = [
          scheme.name,
          scheme.description,
          scheme.eligibilityDetails || scheme.eligibility,
          scheme.benefitDetails || scheme.benefits,
          scheme.provider,
          scheme.state,
          scheme.canonicalCategory,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!searchText.includes(q)) return false;
      }
      return true;
    });
    return sortCatalogItems(list, 'status');
  }, [
    schemes,
    activeTab,
    selectedCategory,
    selectedState,
    selectedAgeGroup,
    searchQuery,
    bookmarks,
  ]);

  const pageCount = Math.max(1, Math.ceil(filteredSchemes.length / pageSize));
  const safePage = Math.min(currentPage, pageCount);
  const visibleSchemes = filteredSchemes.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const hasFilters = Boolean(
    activeTab !== 'programs' ||
      selectedCategory ||
      selectedState ||
      selectedAgeGroup ||
      searchQuery
  );

  const clearAllFilters = () => {
    setActiveTab('programs');
    setSelectedCategory('');
    setSelectedState('');
    setSelectedAgeGroup('');
    setSearchQuery('');
    setCurrentPage(1);
    setSearchParams({});
  };

  const activeChips = [
    selectedCategory ? { key: 'cat', label: t(selectedCategory), clear: () => setSelectedCategory('') } : null,
    selectedState ? { key: 'state', label: selectedState, clear: () => setSelectedState('') } : null,
    selectedAgeGroup ? { key: 'age', label: selectedAgeGroup, clear: () => setSelectedAgeGroup('') } : null,
    searchQuery ? { key: 'q', label: `“${searchQuery}”`, clear: () => setSearchQuery('') } : null,
  ].filter(Boolean);

  return (
    <main id="main" className="wrap py-8 md:py-12">
      {/* Page Header */}
      <header className="sh-page-hero flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="min-w-0">
          <h1>{t('Explore Schemes & Support')}</h1>
          <p className="max-w-2xl">
            {t('Browse government welfare schemes and financial support. Scholarships and fellowships are listed in the dedicated directory.')}
          </p>
          {loading && <p className="sr-only">{t('Loading the full scheme catalog…')}</p>}
          {error && (
            <p className="text-sm text-[#FFE0E6] font-semibold mt-2">
              {t('Could not load scraped schemes: {error}', { error: error.message })}
            </p>
          )}
        </div>
        <Link
          to="/scholarships"
          className="sh-btn sh-btn-gold text-sm shrink-0 self-start md:self-end whitespace-nowrap h-[44px] px-4"
        >
          <Award size={17} className="shrink-0" aria-hidden="true" />
          <span>{t('Scholarships & Fellowships →')}</span>
        </Link>
      </header>

      {/* Type Tabs */}
      <div role="tablist" aria-label={t('Program types')} className="flex flex-wrap items-center gap-2 mb-6">
        {TYPE_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setCurrentPage(1);
              }}
              className={`sh-btn text-sm min-h-[40px] px-4 transition-colors duration-150 ${
                active ? 'sh-btn-primary' : 'sh-btn-ghost'
              }`}
            >
              <span>{t(tab.label)}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  active ? 'bg-white/20 text-white' : 'bg-[var(--plum1)] text-[var(--plum9)]'
                }`}
              >
                {tabCounts[tab.id] ?? 0}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="lg:hidden ml-auto sh-btn sh-btn-ghost text-sm min-h-[40px] px-4"
          aria-expanded={mobileFiltersOpen}
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          {t('Filters')}
        </button>
      </div>

      {/* 2-Column Directory Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-7 items-start">
        {/* Left Filter Sidebar */}
        <aside
          aria-label={t('Filters')}
          className={`sh-filter-panel lg:sticky lg:top-24 lg:self-start space-y-5 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <h2 className="text-lg font-extrabold text-[var(--plum9)]">{t('Filters')}</h2>

          <div className="sh-field">
            <label htmlFor="schemes-search">{t('Search')}</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--plum6)]" aria-hidden="true" />
              <input
                id="schemes-search"
                type="search"
                placeholder={t('Search schemes...')}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                style={{ paddingLeft: '36px', paddingRight: searchQuery ? '32px' : '12px' }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  aria-label={t('Clear search')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--plum9)]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <fieldset className="border-0 p-0 m-0">
            <legend className="font-bold text-sm text-[var(--plum9)] mb-2">{t('Filter by category')}</legend>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2.5 min-h-[32px] cursor-pointer text-sm">
                <input
                  type="radio"
                  name="scheme-category"
                  checked={selectedCategory === ''}
                  onChange={() => {
                    setSelectedCategory('');
                    setCurrentPage(1);
                  }}
                  className="w-4 h-4 accent-[var(--plum7)]"
                />
                <span>{t('All Categories')}</span>
              </label>
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-2.5 min-h-[32px] cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="scheme-category"
                    checked={selectedCategory === cat}
                    onChange={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className="w-4 h-4 accent-[var(--plum7)]"
                  />
                  <span>{t(cat)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="sh-field">
            <label htmlFor="schemes-state">{t('Filter by state')}</label>
            <select
              id="schemes-state"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">{t('All States')}</option>
              {availableStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="sh-field">
            <label htmlFor="schemes-age">{t('Filter by age group')}</label>
            <select
              id="schemes-age"
              value={selectedAgeGroup}
              onChange={(e) => {
                setSelectedAgeGroup(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">{t('All Age Groups')}</option>
              {ageGroups.map((group) => (
                <option key={group.value} value={group.value}>
                  {group.label}
                </option>
              ))}
            </select>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="sh-btn sh-btn-ghost w-full text-sm"
            >
              {t('Clear All Filters')}
            </button>
          )}
        </aside>

        {/* Results Column */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <strong className="text-lg text-[var(--plum9)]" aria-live="polite">
              {t('Showing {count} of {total} programs', {
                count: filteredSchemes.length,
                total: tabCounts[activeTab] ?? 0,
              })}
            </strong>
            {activeChips.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => {
                      chip.clear();
                      setCurrentPage(1);
                    }}
                    className="sh-chip hover:bg-[var(--plum6)] hover:text-white transition-colors"
                  >
                    <span>{chip.label}</span>
                    <X size={13} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading && visibleSchemes.length === 0 ? (
            <div className="grid grid-cols-1 gap-4" aria-label={t('Loading schemes')}>
              {[0, 1, 2].map((i) => (
                <CatalogCardSkeleton key={i} />
              ))}
            </div>
          ) : visibleSchemes.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {visibleSchemes.map((scheme, idx) => (
                <CatalogCard
                  key={scheme.id}
                  item={scheme}
                  bookmarked={isBookmarked(scheme.id)}
                  onToggleBookmark={toggleBookmark}
                  accentGold={idx % 2 === 1}
                />
              ))}
            </div>
          ) : (
            <div className="sh-empty-state">
              <svg
                className="w-[140px] h-auto mx-auto mb-3 block"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 160 120"
                role="img"
                aria-label="Empty search"
              >
                <rect x="20" y="30" width="100" height="70" rx="10" fill="#FCE4EC" />
                <rect x="34" y="46" width="48" height="8" rx="4" fill="#E9B8CA" />
                <rect x="34" y="62" width="72" height="8" rx="4" fill="#EBD9DE" />
                <circle cx="108" cy="46" r="22" fill="#fff" stroke="#B02A63" strokeWidth="6" />
                <path d="m124 64 18 18" stroke="#B02A63" strokeWidth="7" strokeLinecap="round" />
                <path d="M100 46h16" stroke="#E8A100" strokeWidth="5" strokeLinecap="round" />
              </svg>
              <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-2">
                {t(activeTab === 'saved' ? 'No Saved Schemes Yet' : 'No Matching Schemes Found')}
              </h3>
              <p className="text-sm text-[var(--muted)] max-w-md mx-auto mb-5">
                {activeTab === 'saved'
                  ? t('Click the bookmark icon on any scheme or scholarship card to save it here.')
                  : t('Try adjusting your filters or search terms above.')}
              </p>
              <button type="button" onClick={clearAllFilters} className="sh-btn sh-btn-ghost text-sm">
                {t('Clear All Filters')}
              </button>
            </div>
          )}

          {filteredSchemes.length > 0 && pageCount > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((page) => Math.max(1, Math.min(page, pageCount) - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={safePage === 1}
                className="sh-btn sh-btn-ghost text-sm min-h-[44px] sm:min-h-[40px] px-5 disabled:opacity-45"
              >
                {t('Previous')}
              </button>
              <span className="text-sm font-semibold text-[var(--muted)]">
                {t('Page {page} of {total}', { page: safePage, total: pageCount })}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((page) => Math.min(pageCount, Math.min(page, pageCount) + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={safePage === pageCount}
                className="sh-btn sh-btn-ghost text-sm min-h-[44px] sm:min-h-[40px] px-5 disabled:opacity-45"
              >
                {t('Next')}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
