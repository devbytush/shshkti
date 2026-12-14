import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, ExternalLink, Youtube } from 'lucide-react'
import type { SchemeRecord } from '../types'
import { getSourceDisplayName } from '../utils/links'

interface SchemeCardProps {
  scheme: SchemeRecord
  isSaved: boolean
  onToggleSave: (id: string) => void
}

function StatusDot({ status }: { status: SchemeRecord['status'] }) {
  const dotColor =
    status === 'Open'
      ? 'bg-[#285747] ring-2 ring-[#D7E58C]'
      : status === 'Ongoing'
      ? 'bg-[#56836A]'
      : status === 'Discontinued'
      ? 'bg-[#142A24]/45'
      : 'bg-[#A4BD78]'

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#285747]">
      <span className={`h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
      <span className={status === 'Discontinued' ? 'text-[#142A24]/70' : ''}>{status}</span>
    </span>
  )
}

export function SchemeCard({ scheme, isSaved, onToggleSave }: SchemeCardProps) {
  const primarySourceUrl = scheme.source_urls[0]
  const primarySourceName = primarySourceUrl
    ? getSourceDisplayName(primarySourceUrl, scheme.sources)
    : scheme.sources[0]

  return (
    <article
      className={`group flex flex-col justify-between rounded-xl border p-5 transition-colors ${
        scheme.is_discontinued
          ? 'border-[#142A24]/18 bg-[#ECE6CC]/65'
          : 'border-[#142A24]/12 bg-[#FCFBF4] hover:border-[#285747]/40'
      }`}
    >
      <div>
        {/* Minimalist Top Meta Line */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#56836A]">
            <StatusDot status={scheme.status} />
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#285747]">{scheme.type}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.state}</span>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(scheme.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${scheme.title} from saved` : `Save ${scheme.title}`}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              isSaved
                ? 'bg-[#142A24] text-[#D7E58C]'
                : 'text-[#56836A] hover:bg-[#ECE6CC] hover:text-[#142A24]'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>

        {/* Title & Provider */}
        <Link to={`/schemes/${scheme.id}`} className="mt-2.5 block">
          <h3
            className={`font-display text-lg font-medium leading-snug text-[#142A24] group-hover:text-[#285747] ${
              scheme.is_discontinued ? 'line-through decoration-[#56836A]/70' : ''
            }`}
          >
            {scheme.title}
          </h3>
        </Link>

        <p className="mt-1 truncate text-xs text-[#56836A]">
          {scheme.level} · {scheme.ministry_or_provider}
        </p>

        {/* Discontinued Quiet Notice */}
        {scheme.is_discontinued && (
          <p className="mt-2.5 border-l-2 border-[#142A24]/45 pl-2.5 text-xs leading-relaxed text-[#285747]">
            <strong className="text-[#142A24]">Discontinued:</strong>{' '}
            {scheme.replaced_by ? `Replaced by ${scheme.replaced_by}` : scheme.discontinued_reason}
          </p>
        )}

        {/* Summary */}
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#142A24]/80">
          {scheme.summary}
        </p>

        {/* Quiet Text Tags */}
        {scheme.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#56836A]">
            {scheme.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                to={`/schemes?tag=${encodeURIComponent(tag)}`}
                className="hover:text-[#142A24] hover:underline"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Minimalist Action Row + Source Link Below */}
      <div className="mt-4 border-t border-[#142A24]/10 pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/schemes/${scheme.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142A24] hover:text-[#285747]"
          >
            <span>Eligibility &amp; docs</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            {scheme.official_url && (
              <a
                href={scheme.official_url}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Official Portal"
                className="inline-flex items-center gap-1 rounded-lg border border-[#142A24]/15 bg-[#FCFBF4] px-2 py-1.5 text-xs font-medium text-[#285747] hover:border-[#285747] hover:text-[#142A24]"
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                <span>Portal</span>
              </a>
            )}
            <a
              href={scheme.youtube_tutorial_url}
              target="_blank"
              rel="noopener noreferrer"
              title="Search filtered YouTube tutorials on how to apply"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#285747]/20 bg-[#F5F0D8] px-2.5 py-1.5 text-xs font-semibold text-[#285747] hover:border-[#285747] hover:bg-[#D7E58C]/45 hover:text-[#142A24]"
            >
              <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
              <span>How to apply</span>
            </a>
          </div>
        </div>

        {/* Scraped Source Page Attribution Link */}
        {primarySourceUrl && (
          <div className="mt-2.5 flex items-center gap-1 text-[11px] text-[#56836A]">
            <span>Source:</span>
            <a
              href={primarySourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate font-medium text-[#285747] underline-offset-2 hover:text-[#142A24] hover:underline"
            >
              {primarySourceName} ↗
            </a>
          </div>
        )}
      </div>
    </article>
  )
}
