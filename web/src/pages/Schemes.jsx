import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Award, Search, X } from 'lucide-react';
import CatalogCard from '../components/CatalogCard';
import {
  categories,
  ageGroups,
  states,
} from '../data/schemes';
import {
  isScholarshipItem,
  sortCatalogItems,
  useSchemeCatalog,
} from '../data/schemeCatalog';
import { useBookmarks } from '../utils/bookmarks';

const TYPE_TABS = [
  { id: 'programs', label: 'Schemes & Support' },
  { id: 'loans', label: 'Loans & Subsidies' },
  { id: 'saved', label: 'Saved' },
];

const LOAN_TYPES = new Set(['Loan', 'Subsidy', 'Subsidy + Loan', 'Financial / Loan']);

export default function Schemes() {
  const { schemes, loading, error } = useSchemeCatalog();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(() => {
    const requestedTab = searchParams.get('tab');
    return TYPE_TABS.some((tab) => tab.id === requestedTab) ? requestedTab : 'programs';
  });
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get('category') || ''
  );
  const [selectedState, setSelectedState] = useState(() => searchParams.get('state') || '');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState(
    () => searchParams.get('age') || ''
  );
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const requestedTab = searchParams.get('tab');
    const paramQ = searchParams.get('q');
    if (paramCat !== null) setSelectedCategory(paramCat);
    if (requestedTab !== null) {
      setActiveTab(TYPE_TABS.some((tab) => tab.id === requestedTab) ? requestedTab : 'programs');
    }
    if (paramQ !== null) setSearchQuery(paramQ);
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
  const visibleSchemes = filteredSchemes.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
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

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-[#673AB7] mb-2">
            Explore Schemes &amp; Support
          </h1>
          <p className="text-gray-600 max-w-2xl">
            Browse government welfare schemes and financial support. Scholarships and fellowships are listed in the dedicated directory.
          </p>
          {loading && <p className="text-sm text-gray-500 mt-2">Loading the full scheme catalog…</p>}
          {error && (
            <p className="text-sm text-red-700 mt-2">
              Could not load scraped schemes: {error.message}
            </p>
          )}
        </div>
        <Link
          to="/scholarships"
          className="inline-flex items-center gap-2 bg-[#EDE7F6] text-[#673AB7] font-bold px-5 py-3 rounded-xl hover:bg-[#D1C4E9] transition-colors text-sm shrink-0"
        >
          <Award size={18} />
          Browse Scholarships &amp; Fellowships →
        </Link>
      </div>

      {/* Type Tabs */}
      <div
        role="tablist"
        aria-label="Program types"
        className="flex flex-wrap gap-2 mb-6"
      >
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
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                active
                  ? 'bg-[#673AB7] text-white shadow-sm'
                  : 'bg-[#EDE7F6] text-[#5E35B1] hover:bg-[#D1C4E9]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  active ? 'bg-white/20 text-white' : 'bg-white text-[#673AB7]'
                }`}
              >
                {tabCounts[tab.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Panel */}
      <div className="bg-[#F8F9FA] rounded-2xl p-6 shadow-sm mb-8 border border-purple-100">
        <div className="relative mb-4">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#673AB7]" />
          <input
            type="text"
            placeholder="Search schemes, benefits, or eligibility..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Search schemes"
            className="w-full border border-gray-300 bg-white rounded-xl pl-11 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCurrentPage(1);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#673AB7]"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by category"
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-800 text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by state"
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-800 text-sm"
          >
            <option value="">All States</option>
            {availableStates.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>

          <select
            value={selectedAgeGroup}
            onChange={(e) => {
              setSelectedAgeGroup(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by age group"
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-800 text-sm"
          >
            <option value="">All Age Groups</option>
            {ageGroups.map((group) => (
              <option key={group.value} value={group.value}>
                {group.label}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Results Count + Clear */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-sm text-gray-600">
          Showing <strong className="text-[#673AB7]">{filteredSchemes.length}</strong> of{' '}
          {tabCounts[activeTab] ?? 0} programs
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-bold text-[#673AB7] bg-[#EDE7F6] px-3.5 py-1.5 rounded-full hover:bg-[#D1C4E9]"
          >
            Clear All Filters
          </button>
        )}
      </div>

      {/* Results Grid or Inline Empty State */}
      {visibleSchemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSchemes.map((scheme) => (
            <CatalogCard
              key={scheme.id}
              item={scheme}
              bookmarked={isBookmarked(scheme.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-purple-100">
          <h2 className="text-2xl font-bold text-[#673AB7] mb-3">
            {activeTab === 'saved' ? 'No Saved Schemes Yet' : 'No Matching Schemes Found'}
          </h2>
          <p className="text-gray-600 mb-6 text-sm max-w-md mx-auto">
            {activeTab === 'saved'
              ? 'Click the bookmark icon on any scheme or scholarship card to save it here.'
              : 'Try adjusting your filters or search terms above.'}
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="bg-[#673AB7] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-purple-800 transition-all"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {filteredSchemes.length > 0 && pageCount > 1 && (
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="rounded-lg bg-[#EDE7F6] px-4 py-2 font-semibold text-[#673AB7] disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
              disabled={currentPage === pageCount}
              className="rounded-lg bg-[#EDE7F6] px-4 py-2 font-semibold text-[#673AB7] disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
