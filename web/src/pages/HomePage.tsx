import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Home,
  Search,
  ShieldAlert,
  ShieldCheck,
  Wallet,
  Wrench,
} from 'lucide-react'
import { SchemeCard } from '../components/SchemeCard'
import { useSchemes } from '../context/SchemesContext'

const CATEGORIES = [
  {
    name: 'Education & Scholarships',
    desc: 'School, UG, PG, STEM & merit scholarships',
    icon: GraduationCap,
  },
  {
    name: 'Financial Assistance & Welfare',
    desc: 'Direct cash transfers, girl child savings & grants',
    icon: Wallet,
  },
  {
    name: 'Entrepreneurship & Employment',
    desc: 'SHG credit, MSME loans & startup support',
    icon: Briefcase,
  },
  {
    name: 'Health, Maternity & Nutrition',
    desc: 'Maternal care, nutrition & medical coverage',
    icon: HeartPulse,
  },
  {
    name: 'Social Security & Pension',
    desc: 'Widow, destitute & senior citizen pensions',
    icon: ShieldCheck,
  },
  {
    name: 'Safety, Legal & Protection',
    desc: 'Helplines, one-stop centres & legal aid',
    icon: ShieldAlert,
  },
  {
    name: 'Skill Development & Training',
    desc: 'Vocational courses, digital literacy & stipends',
    icon: Wrench,
  },
  {
    name: 'Housing, Agriculture & Rural',
    desc: 'Rural housing, LPG & agri-allied support',
    icon: Home,
  },
]

export function HomePage() {
  const { schemes, loading, stats, categoryCounts, savedIds, toggleSave } = useSchemes()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/schemes?q=${encodeURIComponent(trimmed)}` : '/schemes')
  }

  // Show 4 crisp open/featured women-specific schemes
  const featured = schemes
    .filter((s) => !s.is_discontinued && s.target_gender === 'Women & Girls Only' && s.benefits.length > 0 && s.eligibility.length > 0)
    .slice(0, 4)

  return (
    <div>
      {/* Calm Minimalist Editorial Hero */}
      <section className="border-b border-[#142A24]/10 bg-[#F5F0D8]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#285747]">
              Pan-India Public Directory
            </p>
            <h1 className="font-display mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-[#142A24] sm:text-5xl">
              Schemes and scholarships for women across India.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#285747] sm:text-lg">
              Clear eligibility criteria, document checklists, official links, and filtered YouTube
              application guides — organized across Central and State portals.
            </p>

            {/* Single Clean Search Input */}
            <form onSubmit={handleSubmit} className="mt-8">
              <label htmlFor="home-search" className="sr-only">
                Search schemes or scholarships
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#56836A]"
                    aria-hidden="true"
                  />
                  <input
                    id="home-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Pragati, Beti Bachao, widow pension, Haryana..."
                    className="h-12 w-full rounded-xl border border-[#142A24]/20 bg-[#FCFBF4] pl-10 pr-4 text-sm text-[#142A24] placeholder:text-[#56836A] focus:border-[#285747] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#142A24] px-6 text-sm font-semibold text-[#F5F0D8] hover:bg-[#285747]"
                >
                  <span>Search</span>
                  <ArrowRight className="h-4 w-4 text-[#D7E58C]" aria-hidden="true" />
                </button>
              </div>
            </form>

            {/* Quiet Metadata Line (No noisy stat cards) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#56836A]">
              <span>
                <strong className="font-semibold text-[#142A24]">{stats.active}</strong> active
                programs
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="font-semibold text-[#142A24]">{stats.womenOnly}</strong>{' '}
                women-exclusive
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="font-semibold text-[#142A24]">{stats.statesCount}+</strong>{' '}
                states &amp; UTs
              </span>
              <span aria-hidden="true">·</span>
              <Link to="/discontinued" className="text-[#285747] underline-offset-4 hover:underline">
                {stats.discontinuedCount} discontinued flagged
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Category Directory Index */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-[#142A24]/12 pb-3">
          <h2 className="font-display text-xl font-semibold text-[#142A24] sm:text-2xl">
            Browse by Category
          </h2>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#285747] hover:text-[#142A24]"
          >
            <span>All categories &amp; states</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const count = categoryCounts[cat.name] || 0
            return (
              <Link
                key={cat.name}
                to={`/schemes?category=${encodeURIComponent(cat.name)}`}
                className="group flex flex-col justify-between rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] p-4 hover:border-[#285747]/45"
              >
                <div className="flex items-start justify-between gap-2">
                  <Icon className="h-4 w-4 text-[#285747]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#56836A]">{count}</span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-base font-medium text-[#142A24] group-hover:text-[#285747]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#56836A]">{cat.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Selected Featured Listings */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-[#142A24]/12 pb-3">
          <h2 className="font-display text-xl font-semibold text-[#142A24] sm:text-2xl">
            Featured Active Schemes &amp; Scholarships
          </h2>
          <Link
            to="/schemes"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#285747] hover:text-[#142A24]"
          >
            <span>Explore full directory</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-xl border border-[#142A24]/10 bg-[#FCFBF4]"
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {featured.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isSaved={savedIds.includes(scheme.id)}
                onToggleSave={toggleSave}
              />
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] px-5 py-4">
          <p className="text-sm text-[#285747]">
            Looking for older government schemes that were merged or closed?
          </p>
          <Link
            to="/discontinued"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142A24] hover:text-[#285747]"
          >
            <span>View Discontinued Archive</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
