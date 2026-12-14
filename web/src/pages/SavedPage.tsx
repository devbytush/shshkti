import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark } from 'lucide-react'
import { SchemeCard } from '../components/SchemeCard'
import { useSchemes } from '../context/SchemesContext'

export function SavedPage() {
  const { savedSchemes, savedIds, toggleSave } = useSchemes()

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#142A24]/12 pb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#285747]">
          Personal Shortlist
        </p>
        <h1 className="font-display mt-2 text-2xl font-semibold text-[#142A24] sm:text-3xl">
          Saved Schemes &amp; Scholarships ({savedSchemes.length})
        </h1>
        <p className="mt-1 text-sm text-[#285747]">
          Shortlisted programs and your document checklists are stored locally in your browser.
        </p>
      </div>

      {savedSchemes.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] px-6 py-14 text-center">
          <Bookmark className="mx-auto h-7 w-7 text-[#56836A]" aria-hidden="true" />
          <h2 className="font-display mt-3 text-lg font-medium text-[#142A24]">
            Your shortlist is empty
          </h2>
          <p className="mt-1 text-sm text-[#56836A]">
            Bookmark schemes or scholarships while browsing the directory to keep track of them
            here.
          </p>
          <Link
            to="/schemes"
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#142A24] px-4 py-2.5 text-xs font-semibold text-[#F5F0D8] hover:bg-[#285747]"
          >
            <span>Browse Directory</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {savedSchemes.map((s) => (
            <SchemeCard
              key={s.id}
              scheme={s}
              isSaved={savedIds.includes(s.id)}
              onToggleSave={toggleSave}
            />
          ))}
        </div>
      )}
    </div>
  )
}
