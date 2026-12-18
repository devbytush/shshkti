import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  HeartPulse,
  Landmark,
  Phone,
  Scale,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { lifeStages, getLifeStageById, getStageSchemes } from '../data/lifeStages';
import {
  isScholarshipItem,
  matchesLifeStageScholarship,
  sortCatalogItems,
  useSchemeCatalog,
} from '../data/schemeCatalog';
import CatalogCard from '../components/CatalogCard';
import { useBookmarks } from '../utils/bookmarks';

function StatusBadge({ status }) {
  const styles = {
    VERIFIED: 'bg-[#E6F4F1] text-[#0B4F49]',
    CHECK: 'bg-[var(--gold1)] text-[#8A5A00]',
    CLOSED: 'bg-red-100 text-red-700',
    UNVERIFIED: 'bg-[var(--gold1)] text-[#8A5A00]',
  };
  const label = status === 'UNVERIFIED' ? 'UNVERIFIED — VERIFY ON PORTAL' : status;
  return (
    <span className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${styles[status] || styles.CHECK}`}>
      {label}
    </span>
  );
}

export default function AgePhasePage() {
  const { phaseId } = useParams();
  const phase = getLifeStageById(phaseId);
  const shouldReduceMotion = useReducedMotion();
  const { schemes: catalogSchemes } = useSchemeCatalog();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [stageTab, setStageTab] = useState('curated');

  useEffect(() => {
    setStageTab('curated');
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  }, [phaseId, shouldReduceMotion]);

  const stageScholarships = useMemo(() => {
    if (!phase) return [];
    const matched = catalogSchemes.filter((item) =>
      matchesLifeStageScholarship(item, phase.id)
    );
    return sortCatalogItems(matched, 'status');
  }, [catalogSchemes, phase]);

  if (!phase) {
    return (
      <main id="main" className="min-h-[70vh] py-20 px-4">
        <div className="max-w-2xl mx-auto sh-card p-10 text-center">
          <h1 className="text-3xl font-extrabold text-[var(--plum9)] mb-3">Life Stage Not Found</h1>
          <p className="text-[var(--muted)] mb-6">
            We could not find that age-journey stage. Choose one of the seven stages from Her Journey, Her Growth.
          </p>
          <Link to="/#life-stages" className="sh-btn sh-btn-primary text-sm">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Her Journey, Her Growth
          </Link>
        </div>
      </main>
    );
  }

  const matchedSchemes = getStageSchemes(phase).filter((scheme) => !isScholarshipItem(scheme));
  const currentIndex = lifeStages.findIndex((p) => p.id === phase.id);
  const prevPhase = currentIndex > 0 ? lifeStages[currentIndex - 1] : null;
  const nextPhase = currentIndex < lifeStages.length - 1 ? lifeStages[currentIndex + 1] : null;

  return (
    <main id="main" className="py-12 md:py-16">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to="/#life-stages"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--plum7)] hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Her Journey, Her Growth
          </Link>
          <span className="sh-kind-pill">
            Stage {phase.number} of 0{lifeStages.length} · {phase.tagline}
          </span>
        </div>

        <nav aria-label="Age journey stages" className="flex flex-wrap gap-2 mb-8">
          {lifeStages.map((p) => (
            <Link
              key={p.id}
              to={`/life-stage/${p.id}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                p.id === phase.id
                  ? 'bg-[var(--plum7)] text-white border-[var(--plum7)]'
                  : 'bg-white text-[var(--ink)] border-[var(--line)] hover:bg-[var(--plum1)] hover:text-[var(--plum9)]'
              }`}
            >
              {p.number}. {p.ageRange}
            </Link>
          ))}
        </nav>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="sh-card p-6 md:p-10 mb-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="sh-kind-pill">
              <Sparkles size={14} aria-hidden="true" />
              {phase.ageRange}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--plum6)]">
              {phase.tagline}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--plum9)] mb-4">
            {phase.title}
          </h1>
          <p className="text-base md:text-lg text-[var(--ink)] leading-relaxed max-w-4xl">
            {phase.heroSummary}
          </p>

          <div className="mt-8 bg-[var(--plum0)] rounded-[18px] p-6 border border-[var(--line)]">
            <h2 className="text-lg font-extrabold text-[var(--plum9)] mb-3 flex items-center gap-2">
              <Sparkles size={18} className="text-[var(--plum6)]" aria-hidden="true" />
              Relevant Focus &amp; Opportunities at This Stage
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[var(--ink)]">
              {phase.focus.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[var(--plum6)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        <section className="mb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)]">
                Government Schemes &amp; Scholarships
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1">
                Based on Shshkti&apos;s NGO Financial Access Guide 2026–27 and verified scholarship listings. Items marked CHECK or UNVERIFIED require confirmation on the official portal.
              </p>
            </div>
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--plum7)] hover:underline"
            >
              <Award size={15} aria-hidden="true" />
              Search All Scholarships →
            </Link>
          </div>

          <div role="tablist" aria-label="Stage schemes and scholarships" className="flex flex-wrap gap-2 mb-6">
            <button
              type="button"
              role="tab"
              aria-selected={stageTab === 'curated'}
              onClick={() => setStageTab('curated')}
              className={`sh-btn text-sm min-h-[40px] px-4 ${stageTab === 'curated' ? 'sh-btn-primary' : 'sh-btn-ghost'}`}
            >
              <span>Core Stage Schemes</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${stageTab === 'curated' ? 'bg-white/20 text-white' : 'bg-[var(--plum1)] text-[var(--plum9)]'}`}>
                {matchedSchemes.length + phase.additionalPrograms.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageTab === 'scholarships'}
              onClick={() => setStageTab('scholarships')}
              className={`sh-btn text-sm min-h-[40px] px-4 ${stageTab === 'scholarships' ? 'sh-btn-primary' : 'sh-btn-ghost'}`}
            >
              <span>Scholarships for This Stage</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${stageTab === 'scholarships' ? 'bg-white/20 text-white' : 'bg-[var(--plum1)] text-[var(--plum9)]'}`}>
                {stageScholarships.length}
              </span>
            </button>
          </div>

          {stageTab === 'curated' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {matchedSchemes.map((scheme) => (
                <div key={scheme.id} className="sh-card flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                      <span className="sh-kind-pill">{scheme.type} · {scheme.category}</span>
                      <StatusBadge status={scheme.status} />
                    </div>
                    <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-2">{scheme.name}</h3>
                    <p className="text-sm text-[var(--muted)] mb-4">{scheme.description}</p>
                    <div className="space-y-1.5 text-sm text-[var(--ink)]">
                      <p><strong>Eligibility:</strong> {scheme.eligibility}</p>
                      <p><strong>Benefits:</strong> {scheme.benefits}</p>
                      <p><strong>Application:</strong> {scheme.applicationProcess}</p>
                      <p><strong>Deadline:</strong> {scheme.deadline}</p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                    <Link to={`/scheme/${scheme.id}`} className="text-sm font-bold text-[var(--plum7)] hover:underline">
                      Full Scheme Details →
                    </Link>
                    <a
                      href={scheme.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--safe)] hover:underline"
                    >
                      Official Portal <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}

              {phase.additionalPrograms.map((prog) => (
                <div key={prog.name} className="sh-card is-gold-accent flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                      <span className="text-xs font-bold uppercase bg-[#E6F4F1] text-[#0B4F49] px-2.5 py-1 rounded-full">
                        {prog.category}
                      </span>
                      <StatusBadge status={prog.verified ? 'VERIFIED' : 'UNVERIFIED'} />
                    </div>
                    <h3 className="text-xl font-extrabold text-[var(--plum9)] mb-2">{prog.name}</h3>
                    <div className="space-y-1.5 text-sm text-[var(--ink)]">
                      <p><strong>Benefits:</strong> {prog.benefit}</p>
                      <p><strong>Eligibility:</strong> {prog.eligibility}</p>
                      <p><strong>How to Access:</strong> {prog.application}</p>
                    </div>
                    {prog.verificationNote && (
                      <p className={`mt-3 text-xs rounded-xl px-3 py-2 border ${
                        prog.verified
                          ? 'bg-[#E6F4F1] text-[#0B4F49] border-[#B7DDD6]'
                          : 'bg-[var(--gold1)] text-[#8A5A00] border-[#E8A100]/40'
                      }`}>
                        {prog.verificationNote}
                      </p>
                    )}
                  </div>

                  {prog.officialLink && (
                    <div className="mt-5 pt-4 border-t border-[var(--line)] flex justify-end">
                      <a
                        href={prog.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--safe)] hover:underline"
                      >
                        Official Portal <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : stageScholarships.length > 0 ? (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4">
                {stageScholarships.slice(0, 6).map((item, idx) => (
                  <CatalogCard
                    key={item.id}
                    item={item}
                    bookmarked={isBookmarked(item.id)}
                    onToggleBookmark={toggleBookmark}
                    showStages
                    accentGold={idx % 2 === 1}
                  />
                ))}
              </div>
              <div className="text-center pt-2">
                <Link to="/scholarships" className="sh-btn sh-btn-primary text-sm">
                  Browse All {stageScholarships.length} Scholarships →
                </Link>
              </div>
            </div>
          ) : (
            <div className="sh-empty-state">
              <p className="text-[var(--muted)] text-sm mb-4">
                Browse the full scholarship directory to see opportunities and filter by education stage.
              </p>
              <Link to="/scholarships" className="sh-btn sh-btn-primary text-sm">
                Browse Scholarship Directory →
              </Link>
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          <div className="sh-card">
            <h2 className="text-xl font-extrabold text-[var(--plum9)] mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-[var(--plum6)]" aria-hidden="true" /> Educational Assistance
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--ink)]">
              {phase.educationAssistance.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[var(--plum6)] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sh-card is-gold-accent">
            <h2 className="text-xl font-extrabold text-[var(--plum9)] mb-4 flex items-center gap-2">
              <HeartPulse size={20} className="text-[var(--safe)]" aria-hidden="true" /> Healthcare &amp; Wellbeing Benefits
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--ink)]">
              {phase.healthcareBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[var(--safe)] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sh-card">
            <h2 className="text-xl font-extrabold text-[var(--plum9)] mb-4 flex items-center gap-2">
              <Landmark size={20} className="text-[#8A5A00]" aria-hidden="true" /> Financial Support
            </h2>
            <ul className="space-y-2.5 text-sm text-[var(--ink)]">
              {phase.financialSupport.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#8A5A00] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sh-card is-gold-accent">
            <h2 className="text-xl font-extrabold text-[var(--plum9)] mb-4 flex items-center gap-2">
              <Briefcase size={20} className="text-[var(--plum6)]" aria-hidden="true" /> Employment &amp; Skill Development
            </h2>
            {phase.employmentSkills.length > 0 ? (
              <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                {phase.employmentSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[var(--plum6)] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[var(--muted)] leading-relaxed">{phase.employmentNote}</p>
            )}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-6 flex items-center gap-2">
            <Scale size={24} className="text-[var(--plum6)]" aria-hidden="true" /> Legal Rights &amp; Protection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {phase.legalRights.map((right) => (
              <div key={right.title} className="sh-card">
                <p className="text-xs font-bold uppercase text-[var(--plum6)] mb-1">{right.law}</p>
                <h3 className="text-lg font-extrabold text-[var(--plum9)] mb-2">{right.title}</h3>
                <p className="text-sm text-[var(--muted)] mb-3">{right.description}</p>
                <p className="text-xs font-bold text-[var(--safe)]">Helpline: {right.helpline}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 bg-[var(--plum0)] rounded-[24px] p-7 border border-[var(--line)]">
            <h2 className="text-2xl font-extrabold text-[var(--plum9)] mb-4">
              Eligibility &amp; Application Information
            </h2>
            <ul className="space-y-3 text-sm text-[var(--ink)]">
              {phase.eligibilityAndApplication.map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[var(--plum6)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 bg-[var(--gold1)] border border-[#E8A100]/45 rounded-2xl p-4 flex items-start gap-3 text-xs text-[var(--plum9)]">
              <ShieldAlert size={18} className="shrink-0 text-[#8A5A00] mt-0.5" aria-hidden="true" />
              <p>
                <strong>Scam Safety &amp; Verification:</strong> No genuine government scheme or scholarship charges a fee or asks for your OTP/PIN. Always confirm current eligibility, amounts, and deadlines on the official portal before applying.
              </p>
            </div>
          </div>

          <div className="sh-card p-7">
            <h2 className="text-xl font-extrabold text-[var(--plum9)] mb-4">Official Government Links</h2>
            <ul className="space-y-2.5 mb-6">
              {phase.officialLinks.map((link) => (
                <li key={link.url + link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--plum0)] hover:bg-[var(--plum1)] text-sm font-bold text-[var(--safe)] hover:text-[var(--plum9)] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)] mb-3">
              Key Helplines
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink)]">
              {phase.relevantHelplines.map((h) => (
                <li key={h.number} className="flex items-start gap-2">
                  <Phone size={13} className="text-[var(--safe)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>{h.number}:</strong> {h.purpose}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sh-card p-7 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[var(--plum9)] mb-1">Related Shshkti Resources</h2>
              <p className="text-sm text-[var(--muted)]">Continue exploring verified guides and interactive tools across Shshkti.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {phase.relatedRoutes.map((route) => (
                <Link key={route.to} to={route.to} className="sh-btn sh-btn-ghost text-sm min-h-[40px] px-4">
                  {route.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row justify-between gap-4">
          {prevPhase ? (
            <Link
              to={`/life-stage/${prevPhase.id}`}
              className="flex-1 bg-white rounded-[20px] p-5 border-[1.5px] border-[var(--line)] hover:border-[var(--plum6)] transition-colors flex items-center gap-3"
            >
              <ArrowLeft size={18} className="text-[var(--plum7)] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Previous Stage</p>
                <p className="font-bold text-[var(--plum9)]">
                  {prevPhase.title} ({prevPhase.ageRange})
                </p>
              </div>
            </Link>
          ) : (
            <div className="flex-1" />
          )}

          {nextPhase && (
            <Link
              to={`/life-stage/${nextPhase.id}`}
              className="flex-1 bg-white rounded-[20px] p-5 border-[1.5px] border-[var(--line)] hover:border-[var(--plum6)] transition-colors flex items-center justify-end gap-3 text-right"
            >
              <div>
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Next Stage</p>
                <p className="font-bold text-[var(--plum9)]">
                  {nextPhase.title} ({nextPhase.ageRange})
                </p>
              </div>
              <ArrowRight size={18} className="text-[var(--plum7)] shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
