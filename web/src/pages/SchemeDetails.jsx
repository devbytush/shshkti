import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  Flag,
  Landmark,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { getStatusBadgeMeta, useSchemeCatalog } from '../data/schemeCatalog';
import { buildGoogleAiUrl } from '../components/CatalogCard';
import ReportIssueModal from '../components/ReportIssueModal';
import { useBookmarks } from '../utils/bookmarks';
import { useLanguage } from '../context/LanguageContext';

function toPointers(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  const raw = String(value).trim();
  if (!raw) return [];
  const parts = raw
    .split(/\s*•\s*|\r?\n+|(?<=[^0-9])\s*;\s*/)
    .map((p) => p.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [raw];
}

export default function SchemeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { schemes, loading, error } = useSchemeCatalog();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [reportOpen, setReportOpen] = useState(false);
  const scheme = schemes.find((s) => String(s.id) === id);

  if (!scheme) {
    return (
      <main id="main" className="wrap py-20 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--plum9)] mb-4">
          {t(loading ? 'Loading Scheme Details' : 'Scheme Not Found')}
        </h1>
        {error && (
          <p className="text-red-700 mb-4">
            {t('Could not load scraped schemes: {error}', { error: error.message })}
          </p>
        )}
        <Link to="/schemes" className="sh-btn sh-btn-ghost text-sm">
          {t('← Back to Schemes')}
        </Link>
      </main>
    );
  }

  const statusMeta = getStatusBadgeMeta(scheme);
  const bookmarked = isBookmarked(scheme.id);

  const eligibilityPoints = toPointers(scheme.eligibilityDetails || scheme.eligibility);
  const benefitPoints = toPointers(scheme.benefitDetails || scheme.benefits);
  const documentPoints = toPointers(scheme.documents);
  const processPoints = toPointers(scheme.applicationProcess);
  const googleAiUrl = buildGoogleAiUrl(scheme);

  return (
    <main id="main" className="py-12 md:py-16">
      <div className="wrap max-w-5xl">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/schemes'))}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--plum7)] hover:underline mb-6 bg-transparent border-0 p-0 cursor-pointer"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t('← Back to Schemes').replace('← ', '')}
        </button>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="sh-card p-6 md:p-10"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="sh-kind-pill">{scheme.category}</span>
                <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${statusMeta.className}`}>
                  {scheme.statusLabel || scheme.status}
                </span>
                <span className="text-xs font-bold uppercase bg-[var(--gold1)] text-[#8A5A00] px-3 py-1 rounded-full">
                  {scheme.type}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--plum9)] mb-3">
                {scheme.name}
              </h1>
              <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">
                {scheme.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleBookmark(scheme.id)}
              aria-pressed={bookmarked}
              aria-label={bookmarked ? t('Remove {name} from saved', { name: scheme.name }) : t('Save {name}', { name: scheme.name })}
              className="sh-save-btn shrink-0"
            >
              <Bookmark size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Quick Overview Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
            <div className="sh-meta-box">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] flex items-center gap-1.5 mb-1">
                <Users size={14} className="text-[var(--plum6)]" aria-hidden="true" />
                {t('Target Beneficiaries')}
              </p>
              <p className="text-sm font-semibold text-[var(--plum9)]">{scheme.beneficiaries}</p>
            </div>

            {scheme.provider && (
              <div className="sh-meta-box">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] flex items-center gap-1.5 mb-1">
                  <Landmark size={14} className="text-[var(--plum6)]" aria-hidden="true" />
                  {t('Provider')}
                </p>
                <p className="text-sm font-semibold text-[var(--plum9)]">{scheme.provider}</p>
              </div>
            )}

            {scheme.state && (
              <div className="sh-meta-box">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] flex items-center gap-1.5 mb-1">
                  <MapPin size={14} className="text-[var(--plum6)]" aria-hidden="true" />
                  {t('State / Coverage')}
                </p>
                <p className="text-sm font-semibold text-[var(--plum9)]">{scheme.state}</p>
              </div>
            )}

            <div className="sh-meta-box">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] flex items-center gap-1.5 mb-1">
                <Calendar size={14} className="text-[var(--plum6)]" aria-hidden="true" />
                {t('Deadline')}
              </p>
              <p className="text-sm font-bold text-[var(--plum7)]">
                {scheme.deadline}
                {scheme.applicationMode ? ` · ${scheme.applicationMode}` : ''}
              </p>
            </div>
          </div>

          {/* Detailed Pointer Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <section className="bg-[var(--page)] rounded-[18px] p-5 border border-[var(--line)]">
              <h2 className="text-lg font-extrabold text-[var(--plum9)] mb-3 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[var(--plum6)]" aria-hidden="true" />
                {t('Eligibility')}
              </h2>
              <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                {eligibilityPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--plum6)] shrink-0 mt-2" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-[var(--page)] rounded-[18px] p-5 border border-[var(--line)]">
              <h2 className="text-lg font-extrabold text-[var(--plum9)] mb-3 flex items-center gap-2">
                <Award size={18} className="text-[var(--gold)]" aria-hidden="true" />
                {t('Benefits')}
              </h2>
              <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                {benefitPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] shrink-0 mt-2" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-[var(--page)] rounded-[18px] p-5 border border-[var(--line)]">
              <h2 className="text-lg font-extrabold text-[var(--plum9)] mb-3 flex items-center gap-2">
                <FileText size={18} className="text-[var(--safe)]" aria-hidden="true" />
                {t('Required Documents')}
              </h2>
              <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                {documentPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 size={15} className="text-[var(--safe)] shrink-0 mt-1" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-[var(--page)] rounded-[18px] p-5 border border-[var(--line)]">
              <h2 className="text-lg font-extrabold text-[var(--plum9)] mb-3 flex items-center gap-2">
                <ClipboardList size={18} className="text-[var(--plum7)]" aria-hidden="true" />
                {t('Application Process')}
              </h2>
              <ol className="space-y-2.5 text-sm text-[var(--ink)]">
                {processPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[var(--plum1)] text-[var(--plum9)] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Primary Actions: Official Portal + Learn More (Google AI Mode) */}
          <div className="pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row gap-3.5">
            {scheme.officialLink ? (
              <a
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="sh-btn sh-btn-primary flex-1 text-center"
              >
                {t('Apply on Official Portal')} <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <p className="text-sm text-[var(--muted)] flex-1 self-center">
                {t('No official portal link was found in the scraped listing.')}
              </p>
            )}

            <a
              href={googleAiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sh-btn sh-btn-gold flex-1 text-center"
              title="Opens Google AI Mode with a detailed prompt for this scheme"
            >
              <Sparkles size={17} aria-hidden="true" />
              <span>{t('Learn more')} (Google AI)</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Report Wrong / Missing Information Note */}
          <div className="mt-6 rounded-[16px] bg-[var(--plum0)] border border-[var(--line)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-[var(--ink)] flex items-start sm:items-center gap-2.5">
              <Flag size={17} className="text-[var(--plum6)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>
                {t('Found wrong, outdated, or missing information on this page? Kindly contact us.')}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="sh-btn sh-btn-ghost text-sm min-h-[38px] px-4 shrink-0"
            >
              <Flag size={15} className="text-[var(--plum6)]" aria-hidden="true" />
              <span>{t('Report an issue')}</span>
            </button>
          </div>

          <ReportIssueModal
            schemeName={scheme.name}
            schemeId={scheme.id}
            isOpen={reportOpen}
            onClose={() => setReportOpen(false)}
          />

          <div className="mt-6 text-xs text-[var(--muted)]">
            {scheme.isScraped ? (
              <>
                <p>
                  Scraped from {scheme.sourceNames.join(', ') || 'public sources'}. Always confirm current eligibility, benefits, and deadlines on the official portal.
                </p>
                {scheme.sourceUrls.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {scheme.sourceUrls.map((url) => (
                      <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--plum7)]">
                        {t('View source')}
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p>
                Last verified: {scheme.lastVerified}. Information based on NGO Financial Access Guide 2026–27. Always confirm on official portal before applying.
              </p>
            )}
          </div>
        </motion.article>
      </div>
    </main>
  );
}
