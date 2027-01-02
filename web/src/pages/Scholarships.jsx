import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GraduationCap, Search, ShieldAlert, SlidersHorizontal, X } from 'lucide-react';
import CatalogCard from '../components/CatalogCard';
import CatalogCardSkeleton from '../components/CatalogCardSkeleton';
import {
  isActiveStatus,
  isScholarshipItem,
  sortCatalogItems,
  useSchemeCatalog,
} from '../data/schemeCatalog';
import { scholarshipStages } from '../data/schemes';
import { useBookmarks } from '../utils/bookmarks';
import { useLanguage } from '../context/LanguageContext';

const QUICK_KEYWORDS = [
  'Pragati',
  'Single Girl Child',
  'Post-Matric',
  'Pre-Matric',
  'SC / ST',
  'Engineering',
  'Medical',
  'Fellowship',
  'Merit',
];

const PROVIDER_TABS = [
  { id: 'all', label: 'All Scholarships' },
  { id: 'central', label: 'Central Govt' },
  { id: 'state', label: 'State Govt' },
  { id: 'private', label: 'Private & CSR / NGO' },
  { id: 'fellowship', label: 'Fellowships & Research' },
  { id: 'saved', label: 'Saved' },
];

export default function Scholarships() {
  const { t } = useLanguage();
  const { schemes, loading, error } = useSchemeCatalog();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState(() => searchParams.get('tab') || 'all');
  const [selectedStage, setSelectedStage] = useState(() => searchParams.get('stage') || '');
  const [selectedStatus, setSelectedStatus] = useState(() => searchParams.get('status') || '');
  const [selectedState, setSelectedState] = useState(() => searchParams.get('state') || '');
  const [includeAllIndia, setIncludeAllIndia] = useState(true);
  const [selectedGender, setSelectedGender] = useState(() => searchParams.get('gender') || '');
  const [sortBy, setSortBy] = useState('status');
  const [showAll, setShowAll] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;

  useEffect(() => {
    const paramQ = searchParams.get('q');
    const paramTab = searchParams.get('tab');
    const paramStage = searchParams.get('stage');
    const paramState = searchParams.get('state');
    if (paramQ !== null) setQuery(paramQ);
    if (paramTab !== null) setActiveTab(paramTab);
    if (paramStage !== null) setSelectedStage(paramStage);
    if (paramState !== null) setSelectedState(paramState);
    setCurrentPage(1);
  }, [searchParams]);

  const allScholarships = useMemo(() => schemes.filter(isScholarshipItem), [schemes]);

  const availableStates = useMemo(() => {
    const set = new Set();
    allScholarships.forEach((item) => {
      if (item.state) set.add(item.state);
    });
    return ['All India', ...[...set].filter((s) => s !== 'All India').sort()];
  }, [allScholarships]);

  const matchesProviderTab = (item, tabId) => {
    switch (tabId) {
      case 'central':
        return item.level === 'Central';
      case 'state':
        return item.level === 'State';
      case 'private':
        return item.level === 'Private / Corporate / NGO';
      case 'fellowship':
        return item.type === 'Fellowship';
      case 'saved':
        return isBookmarked(item.id);
      default:
        return true;
    }
  };

  const tabCounts = useMemo(() => {
    const counts = {};
    for (const tab of PROVIDER_TABS) {
      counts[tab.id] = allScholarships.filter((item) => matchesProviderTab(item, tab.id)).length;
    }
    return counts;
  }, [allScholarships, bookmarks]);

  const matchesTextQuery = (item, q) => {
    if (!q.trim()) return true;
    const tokens = q.toLowerCase().trim().split(/\s+/);
    const haystack = [
      item.name,
      item.description,
      item.eligibilityDetails || item.eligibility,
      item.benefitDetails || item.benefits,
      item.provider,
      item.state,
      item.type,
      item.level,
      ...(item.educationStages || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  };

  const baseForStageCounts = useMemo(() => {
    return allScholarships.filter((item) => {
      if (!matchesProviderTab(item, activeTab)) return false;
      if (!matchesTextQuery(item, query)) return false;
      if (selectedStatus === 'active' && !isActiveStatus(item)) return false;
      if (selectedStatus === 'open' && !['VERIFIED', 'OPEN'].includes(item.status)) return false;
      if (selectedStatus === 'ongoing' && item.status !== 'ONGOING') return false;
      if (selectedStatus === 'check' && item.status !== 'CHECK') return false;
      if (selectedStatus === 'closed' && !['CLOSED', 'DISCONTINUED'].includes(item.status)) return false;
      if (selectedGender && item.targetGender !== selectedGender) return false;
      if (selectedState) {
        const stateMatch =
          item.state === selectedState ||
          (item.state || '').toLowerCase().includes(selectedState.toLowerCase()) ||
          (includeAllIndia && item.state === 'All India');
        if (!stateMatch) return false;
      }
      return true;
    });
  }, [
    allScholarships,
    activeTab,
    query,
    selectedStatus,
    selectedGender,
    selectedState,
    includeAllIndia,
    bookmarks,
  ]);

  const stageCounts = useMemo(() => {
    const counts = { '': baseForStageCounts.length };
    for (const stage of scholarshipStages) {
      counts[stage] = baseForStageCounts.filter((item) =>
        (item.educationStages || []).includes(stage)
      ).length;
    }
    return counts;
  }, [baseForStageCounts]);

  const filteredScholarships = useMemo(() => {
    const list = selectedStage
      ? baseForStageCounts.filter((item) =>
          (item.educationStages || []).includes(selectedStage)
        )
      : baseForStageCounts;
    return sortCatalogItems(list, sortBy);
  }, [baseForStageCounts, selectedStage, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredScholarships.length / pageSize));
  const safePage = Math.min(currentPage, pageCount);
  const visibleScholarships = showAll
    ? filteredScholarships
    : filteredScholarships.slice((safePage - 1) * pageSize, safePage * pageSize);

  const hasFilters = Boolean(
    query ||
      activeTab !== 'all' ||
      selectedStage ||
      selectedStatus ||
      selectedState ||
      selectedGender
  );

  const resetFilters = () => {
    setQuery('');
    setActiveTab('all');
    setSelectedStage('');
    setSelectedStatus('');
    setSelectedState('');
    setSelectedGender('');
    setCurrentPage(1);
    setShowAll(false);
    setSearchParams({});
  };

  return (
    <main id="main" className="wrap py-8 md:py-12">
      {/* Header */}
      <header className="sh-page-hero flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="flex items-center gap-3">
            <GraduationCap className="hidden sm:inline text-[var(--gold)]" size={34} aria-hidden="true" />
            {t('All Scholarships')}
          </h1>
          <p className="max-w-3xl">
            {t('Browse and search all {count} central, state, private/CSR scholarships and research fellowships in one place. Non-repayable grants come first before any loan.', { count: allScholarships.length })}
          </p>
          {loading && <p className="sr-only">{t('Loading full scholarship catalog…')}</p>}
          {error && <p className="text-sm text-[#FFE0E6] font-semibold mt-2">{t('Could not load scraped scholarships: {error}', { error: error.message })}</p>}
        </div>
        <Link
          to="/education"
          className="sh-btn sh-btn-gold text-sm shrink-0 self-start md:self-end whitespace-nowrap h-[44px] px-4"
        >
          {t('Education & Loans Guide →')}
        </Link>
      </header>

      {/* Search & Quick Keywords */}
      <div className="bg-white rounded-[20px] border-[1.5px] border-[var(--line)] p-5 mb-6 shadow-[0_10px_28px_rgba(59,10,36,0.06)]">
        <div className="relative mb-4">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--plum6)]" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t('Search any scholarship by name, state, course, eligibility, or provider… (e.g. Pragati, Single Girl Child, MBBS, Maharashtra)')}
            aria-label={t('Search all scholarships')}
            className="w-full border-[1.5px] border-[var(--line)] rounded-full pl-11 pr-10 py-3 text-sm md:text-base bg-[var(--page)] text-[var(--ink)] focus:outline-none focus:border-[var(--plum6)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCurrentPage(1);
              }}
              aria-label={t('Clear search')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[var(--muted)] hover:bg-[var(--plum0)] hover:text-[var(--plum9)]"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-xs font-bold text-[var(--muted)] uppercase tracking-wide mr-1">
            {t('Quick search:')}
          </span>
          {QUICK_KEYWORDS.map((kw) => {
            const active = query.toLowerCase() === kw.toLowerCase();
            return (
              <button
                key={kw}
                type="button"
                onClick={() => {
                  setQuery(active ? '' : kw);
                  setCurrentPage(1);
                }}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150 border ${
                  active
                    ? 'bg-[var(--plum7)] text-white border-[var(--plum7)]'
                    : 'bg-[var(--plum0)] text-[var(--plum9)] border-[var(--line)] hover:bg-[var(--plum1)]'
                }`}
              >
                {kw}
              </button>
            );
          })}
        </div>

        <div role="tablist" aria-label={t('Scholarship provider categories')} className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--line)]">
          {PROVIDER_TABS.map((tab) => {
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
                className={`sh-btn text-sm min-h-[38px] px-4 transition-colors duration-150 ${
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
            className="lg:hidden ml-auto sh-btn sh-btn-ghost text-sm min-h-[38px] px-4"
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            {t('Filters')}
          </button>
        </div>
      </div>

      {/* Directory Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-7 items-start">
        <aside
          aria-label={t('Filters')}
          className={`sh-filter-panel lg:sticky lg:top-24 lg:self-start space-y-5 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <h2 className="text-lg font-extrabold text-[var(--plum9)]">{t('Filters')}</h2>

          <fieldset className="border-0 p-0 m-0">
            <legend className="font-bold text-sm text-[var(--plum9)] mb-2">{t('Education Stage')}</legend>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2.5 min-h-[32px] cursor-pointer text-sm">
                <input
                  type="radio"
                  name="sch-stage"
                  checked={selectedStage === ''}
                  onChange={() => {
                    setSelectedStage('');
                    setCurrentPage(1);
                  }}
                  className="w-4 h-4 accent-[var(--plum7)]"
                />
                <span>{t('All Stages')} ({stageCounts[''] ?? 0})</span>
              </label>
              {scholarshipStages.map((stage) => (
                <label key={stage} className="flex items-center gap-2.5 min-h-[32px] cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="sch-stage"
                    checked={selectedStage === stage}
                    onChange={() => {
                      setSelectedStage(stage);
                      setCurrentPage(1);
                    }}
                    className="w-4 h-4 accent-[var(--plum7)]"
                  />
                  <span>{stage} ({stageCounts[stage] ?? 0})</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="sh-field">
            <label htmlFor="sch-status">{t('Filter by status')}</label>
            <select
              id="sch-status"
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">{t('All Statuses')}</option>
              <option value="active">{t('Active (Verified / Open / Ongoing)')}</option>
              <option value="open">{t('Verified / Open Only')}</option>
              <option value="ongoing">{t('Ongoing Only')}</option>
              <option value="check">{t('Check Official Portal')}</option>
              <option value="closed">{t('Cycle Closed / Discontinued')}</option>
            </select>
          </div>

          <div className="sh-field">
            <label htmlFor="sch-state">{t('Filter by state')}</label>
            <select
              id="sch-state"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">{t('All States & All India')}</option>
              {availableStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {selectedState && selectedState !== 'All India' && (
            <label className="flex items-start gap-2 text-xs text-[var(--muted)] cursor-pointer">
              <input
                type="checkbox"
                checked={includeAllIndia}
                onChange={(e) => {
                  setIncludeAllIndia(e.target.checked);
                  setCurrentPage(1);
                }}
                className="mt-0.5 w-4 h-4 accent-[var(--plum7)]"
              />
              <span>{t('Also include All India scholarships available to {state} residents', { state: selectedState })}</span>
            </label>
          )}

          <div className="sh-field">
            <label htmlFor="sch-gender">{t('Filter by target group')}</label>
            <select
              id="sch-gender"
              value={selectedGender}
              onChange={(e) => {
                setSelectedGender(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">{t('All Eligible Groups')}</option>
              <option value="Women & Girls Only">{t('Women & Girls Only')}</option>
              <option value="Open to All (Includes Women)">{t('Open to All (Includes Women)')}</option>
            </select>
          </div>

          <div className="sh-field">
            <label htmlFor="sch-sort">{t('Sort scholarships')}</label>
            <select
              id="sch-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="status">{t('Sort: Active & Verified First')}</option>
              <option value="name">{t('Sort: Name (A–Z)')}</option>
              <option value="deadline">{t('Sort: Nearest Deadline')}</option>
            </select>
          </div>

          {hasFilters && (
            <button type="button" onClick={resetFilters} className="sh-btn sh-btn-ghost w-full text-sm">
              {t('Reset All Filters')}
            </button>
          )}
        </aside>

        {/* Results */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <strong className="text-lg text-[var(--plum9)]" aria-live="polite">
              {t('Showing {count} of {total} scholarships & fellowships', {
                count: filteredScholarships.length,
                total: allScholarships.length,
              })}
            </strong>
            <div className="flex flex-wrap items-center gap-2">
              {selectedStage && (
                <button
                  type="button"
                  onClick={() => setSelectedStage('')}
                  className="sh-chip hover:bg-[var(--plum6)] hover:text-white transition-colors"
                >
                  {selectedStage} <X size={13} aria-hidden="true" />
                </button>
              )}
              {selectedState && (
                <button
                  type="button"
                  onClick={() => setSelectedState('')}
                  className="sh-chip hover:bg-[var(--plum6)] hover:text-white transition-colors"
                >
                  {selectedState} <X size={13} aria-hidden="true" />
                </button>
              )}
              {filteredScholarships.length > pageSize && (
                <button
                  type="button"
                  onClick={() => {
                    setShowAll((v) => !v);
                    setCurrentPage(1);
                  }}
                  className="sh-btn sh-btn-ghost text-xs min-h-[34px] px-3.5"
                >
                  {showAll ? t('Paginate ({count}/page)', { count: pageSize }) : t('Show all {count}', { count: filteredScholarships.length })}
                </button>
              )}
            </div>
          </div>

          {loading && visibleScholarships.length === 0 ? (
            <div className="grid grid-cols-1 gap-4 mb-10" aria-label={t('Loading scholarships')}>
              {[0, 1, 2].map((i) => (
                <CatalogCardSkeleton key={i} showStages />
              ))}
            </div>
          ) : visibleScholarships.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 mb-10">
              {visibleScholarships.map((item, idx) => (
                <CatalogCard
                  key={item.id}
                  item={item}
                  bookmarked={isBookmarked(item.id)}
                  onToggleBookmark={toggleBookmark}
                  showStages
                  accentGold={idx % 2 === 1}
                />
              ))}
            </div>
          ) : (
            <div className="sh-empty-state mb-10">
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
                {activeTab === 'saved'
                  ? t('No Saved Scholarships Yet')
                  : t('No Matching Scholarships Found')}
              </h3>
              <p className="text-[var(--muted)] text-sm mb-5 max-w-md mx-auto">
                {activeTab === 'saved'
                  ? t('Tap the bookmark icon on any scholarship card to save it here for quick comparison.')
                  : t('Try removing one of your filters or searching a broader keyword like "girl", "merit", or "diploma".')}
              </p>
              <button type="button" onClick={resetFilters} className="sh-btn sh-btn-ghost text-sm">
                {t('Show All Scholarships')}
              </button>
            </div>
          )}

          {!showAll && pageCount > 1 && (
            <div className="flex items-center justify-center gap-4 mb-10">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, Math.min(p, pageCount) - 1));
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
                  setCurrentPage((p) => Math.min(pageCount, Math.min(p, pageCount) + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={safePage === pageCount}
                className="sh-btn sh-btn-ghost text-sm min-h-[44px] sm:min-h-[40px] px-5 disabled:opacity-45"
              >
                {t('Next')}
              </button>
            </div>
          )}

          <div className="bg-[var(--gold1)] border border-[#E8A100]/45 rounded-[20px] p-5 flex items-start gap-3 text-sm text-[var(--plum9)]">
            <ShieldAlert size={20} className="shrink-0 text-[#8A5A00] mt-0.5" aria-hidden="true" />
            <p>
              <strong>{t('Anti-Scam Reminder:')}</strong>{' '}
              {t('No genuine scholarship charges a fee to apply, to be selected, or to receive funds, and none will ever ask for your OTP or bank PIN. Always verify deadlines on the official portal before applying.')}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
