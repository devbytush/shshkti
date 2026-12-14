import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { useSchemes } from '../context/SchemesContext'

export function CategoriesPage() {
  const { categoryCounts, statesList, popularTags } = useSchemes()
  const categories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#142A24]/12 pb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#285747]">
          Taxonomy Index
        </p>
        <h1 className="font-display mt-2 text-2xl font-semibold text-[#142A24] sm:text-3xl">
          Categories, States &amp; Tags
        </h1>
        <p className="mt-1.5 text-sm text-[#285747]">
          Jump straight into any thematic category, Indian state/UT, or eligibility tag.
        </p>
      </div>

      {/* Categories Table / Grid */}
      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-[#142A24]">Categories</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(([name, count]) => (
            <Link
              key={name}
              to={`/schemes?category=${encodeURIComponent(name)}`}
              className="group flex items-center justify-between rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] px-4 py-3.5 hover:border-[#285747]/45"
            >
              <div>
                <div className="text-sm font-semibold text-[#142A24] group-hover:text-[#285747]">
                  {name}
                </div>
                <div className="mt-0.5 text-xs text-[#56836A]">{count} programs</div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#56836A] group-hover:text-[#142A24]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* States & UTs */}
      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-[#142A24]">
          States &amp; Union Territories
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {statesList.map((st) => (
            <Link
              key={st.name}
              to={`/schemes?state=${encodeURIComponent(st.name)}`}
              className="flex items-center justify-between rounded-lg border border-[#142A24]/12 bg-[#FCFBF4] px-3 py-2.5 text-xs hover:border-[#285747]/45"
            >
              <span className="inline-flex items-center gap-1.5 truncate font-medium text-[#142A24]">
                <MapPin className="h-3 w-3 shrink-0 text-[#56836A]" aria-hidden="true" />
                <span className="truncate">{st.name}</span>
              </span>
              <span className="ml-2 shrink-0 font-semibold text-[#56836A]">{st.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Tags */}
      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-[#142A24]">Common Focus Tags</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {popularTags.map((t) => (
            <Link
              key={t.name}
              to={`/schemes?tag=${encodeURIComponent(t.name)}`}
              className="rounded-lg border border-[#142A24]/15 bg-[#FCFBF4] px-3 py-1.5 text-xs font-medium text-[#285747] hover:border-[#285747] hover:text-[#142A24]"
            >
              #{t.name} <span className="text-[#56836A]">({t.count})</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
