import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import { SchemeCard } from '../components/SchemeCard'
import { useSchemes } from '../context/SchemesContext'

const PAGE_SIZE = 18

const CATEGORY_LIST = [
  'All',
  'Education & Scholarships',
  'Financial Assistance & Welfare',
  'Entrepreneurship & Employment',
  'Health, Maternity & Nutrition',
  'Social Security & Pension',
  'Safety, Legal & Protection',
  'Skill Development & Training',
  'Housing, Agriculture & Rural',
]

export function DirectoryPage() {
  const { schemes, loading, savedIds, toggleSave, categoryCounts, statesList, popularTags } =
    useSchemes()
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const q = searchParams.get('q') || ''
  const category = searchParams.get('category') || 'All'
  const type = searchParams.get('type') || 'All'
  const state = searchParams.get('state') || 'All'
  const level = searchParams.get('level') || 'All'
  const gender = searchParams.get('gender') || 'All'
  const status = searchParams.get('status') || 'ActiveOnly'
  const tag = searchParams.get('tag') || ''
  const sort = searchParams.get('sort') || 'relevance'
  const page = Math.max(1, Number(searchParams.get('page') || '1') || 1)

  const setParam = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams)
    for (const [k, v] of Object.entries(updates)) {
      if (!v || v === 'All' || (k === 'status' && v === 'ActiveOnly') || (k === 'sort' && v === 'relevance') || (k === 'page' && v === '1')) {
        next.delete(k)
      } else {
        next.set(k, v)
      }
    }
    if (!('page' in updates)) {
      next.delete('page')
    }
    setSearchParams(next)
  }

  const resetAll = () => setSearchParams({})

  const hasActive =
    Boolean(q || tag) ||
    category !== 'All' ||
    type !== 'All' ||
    state !== 'All' ||
    level !== 'All' ||
    gender !== 'All' ||
    status !== 'ActiveOnly'

  const filtered = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean)

    const list = schemes.filter((s) => {
      if (status === 'ActiveOnly' && s.is_discontinued) return false
      if (status !== 'ActiveOnly' && status !== 'All' && s.status !== status) return false
      if (category !== 'All' && s.category !== category) return false
      if (type !== 'All' && s.type !== type) return false
      if (state !== 'All' && s.state !== state) return false
      if (level !== 'All' && s.level !== level) return false
      if (gender !== 'All' && s.target_gender !== gender) return false
      if (tag && !s.tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return false

      if (terms.length > 0) {
        const hay = [
          s.title,
          s.short_title || '',
          s.summary,
          s.state,
          s.category,
          s.ministry_or_provider,
          ...s.tags,
          ...s.eligibility,
          ...s.documents_required,
        ]
          .join(' ')
          .toLowerCase()
        if (!terms.every((t) => hay.includes(t))) return false
      }
      return true
    })

    if (sort === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title))
    }
    if (sort === 'deadline') {
      return [...list].sort((a, b) => (a.deadline || 'z').localeCompare(b.deadline || 'z'))
    }
    return list
  }, [schemes, q, category, type, state, level, gender, status, tag, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pagedItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const sidebarContent = (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label htmlFor="dir-search" className="mb-1.5 block text-xs font-semibold text-[#285747]">
          Keyword Search
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#56836A]"
            aria-hidden="true"
          />
          <input
            id="dir-search"
            type="search"
            value={q}
            onChange={(e) => setParam({ q: e.target.value })}
            placeholder="Title, state, document..."
            className="h-10 w-full rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] pl-9 pr-8 text-sm text-[#142A24] placeholder:text-[#56836A] focus:border-[#285747] focus:outline-none"
          />
          {q && (
            <button
              type="button"
              onClick={() => setParam({ q: '' })}
              aria-label="Clear keyword"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#56836A] hover:text-[#142A24]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div>
        <div className="mb-2 text-xs font-semibold text-[#285747]">Category</div>
        <div className="space-y-1">
          {CATEGORY_LIST.map((catName) => {
            const active = category === catName
            const count = catName === 'All' ? schemes.length : categoryCounts[catName] || 0
            return (
              <button
                key={catName}
                type="button"
                aria-pressed={active}
                onClick={() => setParam({ category: catName })}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs ${
                  active
                    ? 'bg-[#142A24] font-semibold text-[#F5F0D8]'
                    : 'text-[#142A24]/85 hover:bg-[#ECE6CC]'
                }`}
              >
                <span className="truncate">{catName === 'All' ? 'All Categories' : catName}</span>
                <span className={active ? 'text-[#D7E58C]' : 'text-[#56836A]'}>{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Type, State, Level, Scope, Status */}
      <div className="space-y-3 border-t border-[#142A24]/10 pt-4">
        <div>
          <label htmlFor="dir-type" className="mb-1 block text-xs font-semibold text-[#285747]">
            Program Type
          </label>
          <select
            id="dir-type"
            value={type}
            onChange={(e) => setParam({ type: e.target.value })}
            className="w-full rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] px-2.5 py-2 text-xs font-medium text-[#142A24]"
          >
            <option value="All">All Types</option>
            <option value="Scheme">Scheme</option>
            <option value="Scholarship">Scholarship</option>
            <option value="Fellowship">Fellowship</option>
            <option value="Financial / Loan">Financial / Loan</option>
          </select>
        </div>

        <div>
          <label htmlFor="dir-state" className="mb-1 block text-xs font-semibold text-[#285747]">
            State / UT
          </label>
          <select
            id="dir-state"
            value={state}
            onChange={(e) => setParam({ state: e.target.value })}
            className="w-full rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] px-2.5 py-2 text-xs font-medium text-[#142A24]"
          >
            <option value="All">All India &amp; All States</option>
            {statesList.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name} ({s.count})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dir-level" className="mb-1 block text-xs font-semibold text-[#285747]">
            Funded By
          </label>
          <select
            id="dir-level"
            value={level}
            onChange={(e) => setParam({ level: e.target.value })}
            className="w-full rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] px-2.5 py-2 text-xs font-medium text-[#142A24]"
          >
            <option value="All">All Levels</option>
            <option value="Central">Central Government</option>
            <option value="State">State Government</option>
            <option value="Private / Corporate / NGO">Corporate / NGO</option>
          </select>
        </div>

        <div>
          <label htmlFor="dir-gender" className="mb-1 block text-xs font-semibold text-[#285747]">
            Eligibility Scope
          </label>
          <select
            id="dir-gender"
            value={gender}
            onChange={(e) => setParam({ gender: e.target.value })}
            className="w-full rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] px-2.5 py-2 text-xs font-medium text-[#142A24]"
          >
            <option value="All">All Relevant Programs</option>
            <option value="Women & Girls Only">Women &amp; Girls Only</option>
            <option value="Open to All (Includes Women)">Open to All (Incl. Women)</option>
          </select>
        </div>

        <div>
          <label htmlFor="dir-status" className="mb-1 block text-xs font-semibold text-[#285747]">
            Status
          </label>
          <select
            id="dir-status"
            value={status}
            onChange={(e) => setParam({ status: e.target.value })}
            className="w-full rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] px-2.5 py-2 text-xs font-medium text-[#142A24]"
          >
            <option value="ActiveOnly">Active Only</option>
            <option value="All">All (Incl. Discontinued)</option>
            <option value="Open">Open Applications</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Cycle Closed">Cycle Closed</option>
            <option value="Discontinued">Discontinued / Merged</option>
          </select>
        </div>
      </div>

      {/* Minimal Tag List */}
      <div className="border-t border-[#142A24]/10 pt-4">
        <div className="mb-2 text-xs font-semibold text-[#285747]">Popular Tags</div>
        <div className="flex flex-wrap gap-1.5">
          {popularTags.slice(0, 8).map((t) => {
            const active = tag.toLowerCase() === t.name.toLowerCase()
            return (
              <button
                key={t.name}
                type="button"
                aria-pressed={active}
                onClick={() => setParam({ tag: active ? '' : t.name })}
                className={`rounded-md border px-2 py-1 text-[11px] font-medium ${
                  active
                    ? 'border-[#142A24] bg-[#142A24] text-[#D7E58C]'
                    : 'border-[#142A24]/15 bg-[#FCFBF4] text-[#285747] hover:border-[#285747]'
                }`}
              >
                #{t.name}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#142A24]/12 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-[#142A24] sm:text-3xl">
            Schemes &amp; Scholarships Directory
          </h1>
          <p className="mt-1 text-sm text-[#285747]">
            Showing <strong className="text-[#142A24]">{filtered.length}</strong> of {schemes.length}{' '}
            programs
            {tag && (
              <>
                {' '}
                tagged <strong className="text-[#142A24]">#{tag}</strong>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#142A24]/20 bg-[#FCFBF4] px-3 text-xs font-semibold text-[#142A24] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filters</span>
          </button>

          {hasActive && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#142A24]/20 bg-[#FCFBF4] px-3 text-xs font-semibold text-[#285747] hover:bg-[#ECE6CC]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}

          <label htmlFor="dir-sort" className="sr-only">
            Sort results
          </label>
          <select
            id="dir-sort"
            value={sort}
            onChange={(e) => setParam({ sort: e.target.value })}
            className="rounded-lg border border-[#142A24]/20 bg-[#FCFBF4] px-3 py-2.5 text-xs font-semibold text-[#142A24]"
          >
            <option value="relevance">Sort: Recommended</option>
            <option value="az">Sort: A to Z</option>
            <option value="deadline">Sort: Deadline</option>
          </select>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside
          aria-label="Directory filters"
          className={`${mobileFiltersOpen ? 'block' : 'hidden'} rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] p-4 lg:block lg:self-start`}
        >
          {sidebarContent}
        </aside>

        {/* Results */}
        <div>
          {loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-52 animate-pulse rounded-xl border border-[#142A24]/10 bg-[#FCFBF4]"
                />
              ))}
            </div>
          ) : pagedItems.length === 0 ? (
            <div className="rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] px-6 py-12 text-center">
              <p className="font-display text-lg font-medium text-[#142A24]">
                No programs match these filters
              </p>
              <p className="mt-1 text-sm text-[#56836A]">
                Try broadening your search or switching Status to include all listings.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#142A24] px-4 py-2 text-xs font-semibold text-[#F5F0D8]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {pagedItems.map((scheme) => (
                  <SchemeCard
                    key={scheme.id}
                    scheme={scheme}
                    isSaved={savedIds.includes(scheme.id)}
                    onToggleSave={toggleSave}
                  />
                ))}
              </div>

              {/* Clean Numbered Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Directory pagination"
                  className="mt-8 flex items-center justify-between border-t border-[#142A24]/12 pt-5"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => {
                      setParam({ page: String(currentPage - 1) })
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#142A24]/20 bg-[#FCFBF4] px-3 text-xs font-semibold text-[#142A24] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous
                  </button>

                  <span className="text-xs font-medium text-[#285747]">
                    Page <strong className="text-[#142A24]">{currentPage}</strong> of {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => {
                      setParam({ page: String(currentPage + 1) })
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#142A24]/20 bg-[#FCFBF4] px-3 text-xs font-semibold text-[#142A24] disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
