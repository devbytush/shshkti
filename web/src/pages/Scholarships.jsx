import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Award, GraduationCap, Search, ShieldAlert, X } from 'lucide-react';
import CatalogCard from '../components/CatalogCard';
import {
  isActiveStatus,
  isScholarshipItem,
  sortCatalogItems,
  useSchemeCatalog,
} from '../data/schemeCatalog';
import { scholarshipStages } from '../data/schemes';
import { useBookmarks } from '../utils/bookmarks';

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
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;

  // Keep state synced if user navigates here with new query params (e.g. from Navbar search)
  useEffect(() => {
    const paramQ = searchParams.get('q');
    const paramTab = searchParams.get('tab');
    const paramStage = searchParams.get('stage');
    if (paramQ !== null) setQuery(paramQ);
    if (paramTab !== null) setActiveTab(paramTab);
    if (paramStage !== null) setSelectedStage(paramStage);
  }, [searchParams]);

  const allScholarships = useMemo(
    () => schemes.filter(isScholarshipItem),
    [schemes]
  );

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

  // Base list after tab + text + other non-stage filters (used for stage pill counts)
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
  const visibleScholarships = showAll
    ? filteredScholarships
    : filteredScholarships.slice((currentPage - 1) * pageSize, currentPage * pageSize);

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
    <div className="bg-[#FAF7F2]/50 min-h-screen py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE7F6] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#673AB7] mb-3">
            <Award size={14} /> Complete Scholarship &amp; Fellowship Directory
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-3 flex items-center justify-center gap-3">
            <GraduationCap className="hidden sm:inline" /> All Scholarships
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Browse and search all {allScholarships.length} central, state, private/CSR scholarships and research fellowships in one place. Non-repayable grants come first before any loan.
          </p>
          {loading && <p className="text-sm text-gray-500 mt-2">Loading full scholarship catalog…</p>}
          {error && <p className="text-sm text-red-700 mt-2">Could not load scraped scholarships: {error.message}</p>}
        </div>

        {/* Search Panel */}
        <div className="bg-white rounded-3xl p-5 md:p-7 shadow-sm border border-purple-100 mb-6">
          <div className="relative mb-4">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#673AB7]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search any scholarship by name, state, course, eligibility, or provider… (e.g. Pragati, Single Girl Child, MBBS, Maharashtra)"
              aria-label="Search all scholarships"
              className="w-full border-2 border-purple-200 rounded-2xl pl-12 pr-11 py-3.5 text-sm md:text-base focus:outline-none focus:border-[#673AB7]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:bg-purple-50 hover:text-[#673AB7]"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Quick Keyword Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide mr-1">
              Quick search:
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
                  className={`text-xs font-semibold px-3 py-1 rounded-full transition-colors border ${
                    active
                      ? 'bg-[#673AB7] text-white border-[#673AB7]'
                      : 'bg-[#FAF7F2] text-[#673AB7] border-purple-100 hover:bg-[#EDE7F6]'
                  }`}
                >
                  {kw}
                </button>
              );
            })}
          </div>

          {/* Primary Provider-Level Tabs */}
          <div role="tablist" aria-label="Scholarship provider categories" className="flex flex-wrap gap-2 pb-4 border-b border-purple-100">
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
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#673AB7] text-white shadow-sm'
                      : 'bg-[#EDE7F6]/70 text-[#5E35B1] hover:bg-[#EDE7F6]'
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

          {/* Secondary Education-Stage Tabs */}
          <div className="pt-4 pb-4 border-b border-purple-100">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
              Education Stage
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedStage('');
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors border ${
                  selectedStage === ''
                    ? 'bg-[#2E5A36] text-white border-[#2E5A36]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
                }`}
              >
                All Stages ({stageCounts[''] ?? 0})
              </button>
              {scholarshipStages.map((stage) => {
                const active = selectedStage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => {
                      setSelectedStage(active ? '' : stage);
                      setCurrentPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors border ${
                      active
                        ? 'bg-[#2E5A36] text-white border-[#2E5A36]'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    {stage} ({stageCounts[stage] ?? 0})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by status"
              className="border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-white text-gray-800"
            >
              <option value="">All Statuses</option>
              <option value="active">Active (Verified / Open / Ongoing)</option>
              <option value="open">Verified / Open Only</option>
              <option value="ongoing">Ongoing Only</option>
              <option value="check">Check Official Portal</option>
              <option value="closed">Cycle Closed / Discontinued</option>
            </select>

            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by state"
              className="border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-white text-gray-800"
            >
              <option value="">All States &amp; All India</option>
              {availableStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              value={selectedGender}
              onChange={(e) => {
                setSelectedGender(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by target group"
              className="border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-white text-gray-800"
            >
              <option value="">All Eligible Groups</option>
              <option value="Women & Girls Only">Women &amp; Girls Only</option>
              <option value="Open to All (Includes Women)">Open to All (Includes Women)</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Sort scholarships"
              className="border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-white text-gray-800"
            >
              <option value="status">Sort: Active &amp; Verified First</option>
              <option value="name">Sort: Name (A–Z)</option>
              <option value="deadline">Sort: Nearest Deadline</option>
            </select>
          </div>

          {selectedState && selectedState !== 'All India' && (
            <label className="inline-flex items-center gap-2 text-xs text-gray-600 mt-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAllIndia}
                onChange={(e) => {
                  setIncludeAllIndia(e.target.checked);
                  setCurrentPage(1);
                }}
                className="rounded text-[#673AB7]"
              />
              Also include All India scholarships available to {selectedState} residents
            </label>
          )}
        </div>

        {/* Summary & Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-gray-600 font-medium">
            Showing <strong className="text-[#673AB7]">{filteredScholarships.length}</strong> of{' '}
            {allScholarships.length} scholarships &amp; fellowships
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#673AB7] bg-[#EDE7F6] px-3.5 py-1.5 rounded-full hover:bg-[#D1C4E9] transition-colors"
              >
                Reset All Filters
              </button>
            )}
            {filteredScholarships.length > pageSize && (
              <button
                type="button"
                onClick={() => {
                  setShowAll((v) => !v);
                  setCurrentPage(1);
                }}
                className="text-xs font-bold text-gray-700 bg-white border border-gray-200 px-3.5 py-1.5 rounded-full hover:border-[#673AB7] transition-colors"
              >
                {showAll ? `Paginate (${pageSize}/page)` : `Show all ${filteredScholarships.length}`}
              </button>
            )}
            <Link
              to="/education"
              className="text-xs font-bold text-[#2E5A36] hover:underline"
            >
              Education &amp; Loans Guide →
            </Link>
          </div>
        </div>

        {/* Results Grid */}
        {visibleScholarships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {visibleScholarships.map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                bookmarked={isBookmarked(item.id)}
                onToggleBookmark={toggleBookmark}
                showStages
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-10 text-center border border-purple-100 mb-10">
            <h2 className="text-2xl font-bold text-[#673AB7] mb-2">
              {activeTab === 'saved'
                ? 'No Saved Scholarships Yet'
                : 'No Matching Scholarships Found'}
            </h2>
            <p className="text-gray-600 text-sm mb-6 max-w-md mx-auto">
              {activeTab === 'saved'
                ? 'Tap the bookmark icon on any scholarship card to save it here for quick comparison.'
                : 'Try removing one of your filters or searching a broader keyword like "girl", "merit", or "diploma".'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-[#673AB7] text-white font-bold px-6 py-2.5 rounded-xl hover:bg-purple-800 transition-colors"
            >
              Show All Scholarships
            </button>
          </div>
        )}

        {/* Pagination */}
        {!showAll && pageCount > 1 && (
          <div className="flex items-center justify-center gap-4 mb-12">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded-xl bg-[#EDE7F6] px-4 py-2 text-sm font-bold text-[#673AB7] disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm font-semibold text-gray-600">
              Page {currentPage} of {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
              disabled={currentPage === pageCount}
              className="rounded-xl bg-[#EDE7F6] px-4 py-2 text-sm font-bold text-[#673AB7] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}

        {/* Safety Footer Note */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
          <ShieldAlert size={18} className="shrink-0 text-amber-700 mt-0.5" />
          <p>
            <strong>Anti-Scam Reminder:</strong> No genuine scholarship charges a fee to apply, to be selected, or to receive funds, and none will ever ask for your OTP or bank PIN. Always verify deadlines on the official portal before applying.
          </p>
        </div>
      </div>
    </div>
  );
}
