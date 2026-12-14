import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Youtube,
} from 'lucide-react'
import { SchemeCard } from '../components/SchemeCard'
import { useSchemes } from '../context/SchemesContext'
import { getSourceDisplayName } from '../utils/links'

export function SchemeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { schemes, loading, savedIds, toggleSave, checkedDocs, toggleDoc } = useSchemes()
  const [copied, setCopied] = useState(false)

  const scheme = schemes.find((s) => s.id === id)

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-xl border border-[#142A24]/10 bg-[#FCFBF4]" />
      </div>
    )
  }

  if (!scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl font-semibold text-[#142A24]">Scheme not found</h1>
        <p className="mt-2 text-sm text-[#285747]">
          The requested scheme or scholarship entry could not be located.
        </p>
        <Link
          to="/schemes"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#142A24] px-4 py-2.5 text-xs font-semibold text-[#F5F0D8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>
      </div>
    )
  }

  const isSaved = savedIds.includes(scheme.id)
  const related = schemes
    .filter(
      (s) =>
        s.id !== scheme.id &&
        !s.is_discontinued &&
        (s.category === scheme.category || (scheme.state !== 'All India' && s.state === scheme.state))
    )
    .slice(0, 2)

  const copyDetails = async () => {
    const txt = `${scheme.title} (${scheme.state})\nOfficial Portal: ${
      scheme.official_url || 'N/A'
    }\nYouTube Guide: ${scheme.youtube_tutorial_url}`
    try {
      await navigator.clipboard.writeText(txt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#56836A]">
        <Link to="/" className="hover:text-[#142A24] hover:underline">
          Overview
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/schemes" className="hover:text-[#142A24] hover:underline">
          Directory
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/schemes?category=${encodeURIComponent(scheme.category)}`}
          className="hover:text-[#142A24] hover:underline"
        >
          {scheme.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-[#142A24]">{scheme.title}</span>
      </nav>

      {/* Main 2-Column Editorial Layout */}
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        {/* Left Reading Column */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#285747]">
            <span className="rounded-md bg-[#142A24] px-2.5 py-0.5 font-semibold text-[#D7E58C]">
              {scheme.status}
            </span>
            <span>{scheme.type}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.state}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.level}</span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-semibold leading-tight text-[#142A24] sm:text-4xl">
            {scheme.title}
          </h1>
          <p className="mt-2 text-sm font-medium text-[#56836A]">
            {scheme.ministry_or_provider} · {scheme.target_gender}
          </p>

          {scheme.is_discontinued && (
            <div className="mt-6 rounded-xl border border-[#142A24]/25 bg-[#ECE6CC] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#142A24]">
                <AlertTriangle className="h-4 w-4 text-[#285747]" aria-hidden="true" />
                <span>This scheme is marked Discontinued / Merged</span>
              </div>
              {scheme.discontinued_reason && (
                <p className="mt-1.5 text-sm text-[#285747]">{scheme.discontinued_reason}</p>
              )}
              {scheme.replaced_by && (
                <p className="mt-1.5 text-sm font-semibold text-[#142A24]">
                  Successor program: {scheme.replaced_by}
                </p>
              )}
            </div>
          )}

          <p className="mt-6 text-base leading-relaxed text-[#142A24]/90">{scheme.summary}</p>

          {/* Benefits */}
          <section className="mt-8 border-t border-[#142A24]/12 pt-6">
            <h2 className="font-display text-xl font-semibold text-[#142A24]">
              Benefits &amp; Support
            </h2>
            {scheme.benefits.length > 0 ? (
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#142A24]/90">
                {scheme.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#285747]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-[#56836A]">
                Complete benefit slabs and disbursement schedules are published on the official
                portal.
              </p>
            )}
          </section>

          {/* Eligibility */}
          <section className="mt-8 border-t border-[#142A24]/12 pt-6">
            <h2 className="font-display text-xl font-semibold text-[#142A24]">
              Eligibility Criteria
            </h2>
            {scheme.eligibility.length > 0 ? (
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#142A24]/90">
                {scheme.eligibility.map((e, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#285747]" aria-hidden="true" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-[#56836A]">
                Open to eligible applicants ({scheme.target_gender}). Confirm exact age, domicile,
                and income limits on the official portal.
              </p>
            )}
          </section>

          {/* Required Documents Interactive Checklist */}
          <section className="mt-8 border-t border-[#142A24]/12 pt-6">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-[#142A24]">
                Required Documents
              </h2>
              {scheme.documents_required.length > 0 && (
                <span className="text-xs text-[#56836A]">Check off items you have ready</span>
              )}
            </div>
            {scheme.documents_required.length > 0 ? (
              <ul className="mt-3 space-y-2 rounded-xl border border-[#142A24]/12 bg-[#FCFBF4] p-4">
                {scheme.documents_required.map((doc, i) => {
                  const checked = !!checkedDocs[`${scheme.id}::${doc}`]
                  return (
                    <li key={i}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg p-1 hover:bg-[#ECE6CC]/45">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDoc(scheme.id, doc)}
                          className="mt-0.5 h-4 w-4 rounded border-[#285747] accent-[#285747]"
                        />
                        <span
                          className={`text-sm leading-relaxed ${
                            checked ? 'text-[#56836A] line-through' : 'text-[#142A24]'
                          }`}
                        >
                          {doc}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-[#56836A]">
                Standard KYC documents usually include Aadhaar Card, Bank Passbook, Domicile
                Proof, and Income/Category Certificate. Verify exact documents on the portal.
              </p>
            )}
          </section>

          {/* How to Apply */}
          {scheme.application_process.length > 0 && (
            <section className="mt-8 border-t border-[#142A24]/12 pt-6">
              <h2 className="font-display text-xl font-semibold text-[#142A24]">
                Application Process
              </h2>
              <ol className="mt-3 space-y-3 text-sm leading-relaxed text-[#142A24]/90">
                {scheme.application_process.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#285747]/30 bg-[#FCFBF4] text-xs font-semibold text-[#142A24]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Tags & Scraped Source Links */}
          <div className="mt-8 border-t border-[#142A24]/12 pt-5 text-xs text-[#56836A]">
            {scheme.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {scheme.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/schemes?tag=${encodeURIComponent(tag)}`}
                    className="rounded-md border border-[#142A24]/15 bg-[#FCFBF4] px-2.5 py-1 font-medium text-[#285747] hover:border-[#285747] hover:text-[#142A24]"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
            <div className="mt-4 rounded-xl border border-[#142A24]/10 bg-[#FCFBF4] p-3.5">
              <div className="font-semibold text-[#142A24]">Scraped Source Page(s)</div>
              {scheme.source_urls.length > 0 ? (
                <ul className="mt-1.5 space-y-1">
                  {scheme.source_urls.map((srcUrl, idx) => (
                    <li key={srcUrl} className="flex items-center gap-1.5">
                      <span className="text-[#56836A]">•</span>
                      <a
                        href={srcUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate font-medium text-[#285747] underline-offset-2 hover:text-[#142A24] hover:underline"
                      >
                        {getSourceDisplayName(srcUrl, scheme.sources)} — {srcUrl}
                      </a>
                      {idx === 0 && scheme.sources.length > 1 && (
                        <span className="sr-only">primary source</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-[#285747]">{scheme.sources.join(', ')}</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Sticky Action Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-[#142A24]/15 bg-[#FCFBF4] p-5">
            <div className="space-y-2.5">
              {scheme.official_url ? (
                <a
                  href={scheme.official_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#142A24] px-4 text-sm font-semibold text-[#F5F0D8] hover:bg-[#285747]"
                >
                  <ExternalLink className="h-4 w-4 text-[#D7E58C]" aria-hidden="true" />
                  <span>Visit Official Portal</span>
                </a>
              ) : (
                scheme.source_urls[0] && (
                  <a
                    href={scheme.source_urls[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#142A24]/25 bg-[#ECE6CC] px-4 text-sm font-semibold text-[#142A24] hover:bg-[#D7E58C]/60"
                  >
                    <ExternalLink className="h-4 w-4 text-[#285747]" aria-hidden="true" />
                    <span>View on {getSourceDisplayName(scheme.source_urls[0], scheme.sources)}</span>
                  </a>
                )
              )}

              <a
                href={scheme.youtube_tutorial_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#285747]/30 bg-[#D7E58C]/65 px-4 text-sm font-semibold text-[#142A24] hover:bg-[#D7E58C]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>YouTube: How to Apply</span>
              </a>

              <a
                href={scheme.youtube_recent_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-[#142A24]/15 bg-[#F5F0D8] px-3 text-xs font-medium text-[#285747] hover:text-[#142A24]"
              >
                Filter: This year&apos;s tutorials ↗
              </a>
            </div>

            {/* Key Facts */}
            <dl className="mt-5 space-y-3 border-t border-[#142A24]/10 pt-4 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-[#56836A]">Deadline</dt>
                <dd className="text-right font-semibold text-[#142A24]">
                  {scheme.deadline || 'Ongoing'}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#56836A]">Application Mode</dt>
                <dd className="text-right font-semibold text-[#142A24]">
                  {scheme.application_mode}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#56836A]">Coverage</dt>
                <dd className="text-right font-semibold text-[#142A24]">{scheme.state}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#56836A]">Category</dt>
                <dd className="text-right font-semibold text-[#142A24]">{scheme.category}</dd>
              </div>
            </dl>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#142A24]/10 pt-4">
              <button
                type="button"
                onClick={() => toggleSave(scheme.id)}
                className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold ${
                  isSaved
                    ? 'border-[#142A24] bg-[#142A24] text-[#D7E58C]'
                    : 'border-[#142A24]/20 bg-[#F5F0D8] text-[#142A24] hover:border-[#285747]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={copyDetails}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#142A24]/20 bg-[#F5F0D8] text-xs font-semibold text-[#142A24] hover:border-[#285747]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#285747]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Programs */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-[#142A24]/12 pt-8">
          <h2 className="font-display text-xl font-semibold text-[#142A24]">Related Programs</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {related.map((r) => (
              <SchemeCard
                key={r.id}
                scheme={r}
                isSaved={savedIds.includes(r.id)}
                onToggleSave={toggleSave}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
