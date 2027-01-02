import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, GraduationCap, Landmark, MapPin, Sparkles } from 'lucide-react';
import { getStatusBadgeMeta, isScholarshipItem } from '../data/schemeCatalog';
import { useLanguage } from '../context/LanguageContext';

export function buildGoogleAiUrl(item) {
  const prompt = [
    `Explain "${item.name}"`,
    item.provider ? `by ${item.provider}` : '',
    item.state && item.state !== 'All India' ? `(${item.state})` : '(India)',
    'in detail: exact eligibility criteria, benefits and amount, required documents, step-by-step application process, and deadlines.',
  ]
    .filter(Boolean)
    .join(' ');
  return `https://www.google.com/search?udm=50&q=${encodeURIComponent(prompt)}`;
}

export default function CatalogCard({
  item,
  bookmarked = false,
  onToggleBookmark,
  showStages = false,
  accentGold = false,
}) {
  const statusMeta = getStatusBadgeMeta(item);
  const { t } = useLanguage();
  const isScholarship = isScholarshipItem(item);
  const fullEligibility = item.eligibilityDetails || item.eligibility;
  const fullBenefits = item.benefitDetails || item.benefits;

  return (
    <article className={`sh-card flex flex-col justify-between gap-3.5 ${accentGold ? 'is-gold-accent' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="sh-kind-pill">
              {isScholarship ? <GraduationCap size={15} aria-hidden="true" /> : <Landmark size={15} aria-hidden="true" />}
              <span>{t(item.type)}</span>
            </span>
            {item.level && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--plum0)] text-[var(--plum7)] border border-[var(--line)]">
                {t(item.level === 'Private / Corporate / NGO' ? 'Private / CSR' : item.level)}
              </span>
            )}
            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${statusMeta.className}`}>
              {t(statusMeta.label)}
            </span>
          </div>

          <h3 className="text-xl font-extrabold text-[var(--plum9)] leading-snug">
            {item.name}
          </h3>

          {(item.provider || item.state) && (
            <p className="text-sm text-[var(--muted)] mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
              {item.provider && <span>{item.provider}</span>}
              {item.state && (
                <span className="inline-flex items-center gap-1 font-medium text-[var(--plum7)]">
                  <MapPin size={13} aria-hidden="true" />
                  {item.state}
                </span>
              )}
            </p>
          )}
        </div>

        {onToggleBookmark && (
          <button
            type="button"
            onClick={() => onToggleBookmark(item.id)}
            aria-pressed={bookmarked}
            aria-label={bookmarked ? t('Remove {name} from saved', { name: item.name }) : t('Save {name}', { name: item.name })}
            title={bookmarked ? t('Saved — click to remove') : t('Save scholarship/scheme')}
            className="sh-save-btn shrink-0"
          >
            <Bookmark size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      {item.description && (
        <p className="text-sm text-[var(--ink)]/90 leading-relaxed">
          {item.description}
        </p>
      )}

      {showStages && Array.isArray(item.educationStages) && item.educationStages.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {item.educationStages.map((stage) => (
            <span
              key={stage}
              className="text-xs font-medium bg-[var(--page)] text-[var(--plum9)] border border-[var(--line)] px-2.5 py-0.5 rounded-full"
            >
              {stage}
            </span>
          ))}
        </div>
      )}

      <dl className="sh-meta-box grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm m-0">
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">{t('Eligibility')}</dt>
          <dd className="m-0 font-medium text-[var(--ink)] mt-1 leading-relaxed">{fullEligibility}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">{t('Benefit')}</dt>
          <dd className="m-0 font-medium text-[var(--ink)] mt-1 leading-relaxed">{fullBenefits}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">{t('Deadline')}</dt>
          <dd className="m-0 font-semibold text-[var(--plum7)] mt-1 leading-relaxed">{item.deadline}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 mt-0.5 border-t border-[var(--line)]/70">
        {item.officialLink ? (
          <a
            href={item.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--safe)] hover:underline"
          >
            <Landmark size={15} aria-hidden="true" />
            <span>{t('Official Portal')}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <Landmark size={14} aria-hidden="true" />
            {item.isScraped ? t('Verify portal') : t('Verified {date}', { date: item.lastVerified })}
          </span>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={buildGoogleAiUrl(item)}
            target="_blank"
            rel="noopener noreferrer"
            className="sh-btn sh-btn-ghost text-sm min-h-[44px] sm:min-h-[40px] px-4"
            title="Get a full AI-powered explanation on Google AI Mode"
          >
            <Sparkles size={15} className="text-[var(--gold)]" aria-hidden="true" />
            <span>{t('Learn more')}</span>
          </a>
          <Link to={`/scheme/${item.id}`} className="sh-btn sh-btn-primary text-sm min-h-[44px] sm:min-h-[40px] px-5">
            {t('View details')}
          </Link>
        </div>
      </div>
    </article>
  );
}
