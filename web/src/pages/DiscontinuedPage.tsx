import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import { SchemeCard } from '../components/SchemeCard'
import { useSchemes } from '../context/SchemesContext'

export function DiscontinuedPage() {
  const { schemes, savedIds, toggleSave } = useSchemes()
  const discontinued = schemes.filter((s) => s.is_discontinued)
  const cycleClosedCount = schemes.filter((s) => s.status === 'Cycle Closed').length

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#142A24]/12 pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#285747]">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Archive &amp; Status Verification
        </p>
        <h1 className="font-display mt-2 text-2xl font-semibold text-[#142A24] sm:text-3xl">
          Discontinued &amp; Merged Schemes ({discontinued.length})
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#285747]">
          These schemes have been closed to new applicants, wound down, or subsumed into newer
          government umbrellas (such as Mission Shakti or PM VIKAS). They are excluded from default
          active searches and preserved here with successor guidance.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-[#56836A]">
          <span>
            Also tracked: <strong className="text-[#142A24]">{cycleClosedCount}</strong> recurring
            scholarships whose earlier cycle closed
          </span>
          <Link
            to="/schemes?status=Cycle+Closed"
            className="inline-flex items-center gap-1 font-semibold text-[#285747] hover:text-[#142A24] hover:underline"
          >
            <span>View cycle-closed scholarships</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {discontinued.map((scheme) => (
          <SchemeCard
            key={scheme.id}
            scheme={scheme}
            isSaved={savedIds.includes(scheme.id)}
            onToggleSave={toggleSave}
          />
        ))}
      </div>
    </div>
  )
}
