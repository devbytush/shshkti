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
  Sparkles
} from 'lucide-react';
import { lifeStages, getLifeStageById, getStageSchemes } from '../data/lifeStages';
import {
  isScholarshipItem,
  matchesLifeStageScholarship,
  sortCatalogItems,
  useSchemeCatalog,
} from '../data/schemeCatalog';

function StatusBadge({ status }) {
  const styles = {
    VERIFIED: 'bg-green-100 text-green-700',
    CHECK: 'bg-amber-100 text-amber-800',
    CLOSED: 'bg-red-100 text-red-700',
    UNVERIFIED: 'bg-amber-100 text-amber-800'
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
      <div className="bg-[#F8F9FA] min-h-[70vh] py-20 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 text-center shadow-sm border border-purple-100">
          <h1 className="text-3xl font-bold text-[#673AB7] mb-3">Life Stage Not Found</h1>
          <p className="text-gray-600 mb-6">
            We could not find that age-journey stage. Choose one of the seven stages from Her Journey, Her Growth.
          </p>
          <Link
            to="/#life-stages"
            className="inline-flex items-center gap-2 bg-[#673AB7] text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-800 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Her Journey, Her Growth
          </Link>
        </div>
      </div>
    );
  }

  const matchedSchemes = getStageSchemes(phase).filter((scheme) => !isScholarshipItem(scheme));
  const currentIndex = lifeStages.findIndex((p) => p.id === phase.id);
  const prevPhase = currentIndex > 0 ? lifeStages[currentIndex - 1] : null;
  const nextPhase = currentIndex < lifeStages.length - 1 ? lifeStages[currentIndex + 1] : null;

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back link & stage pill strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to="/#life-stages"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#673AB7] hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Her Journey, Her Growth
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-[#673AB7] bg-[#EDE7F6] px-3 py-1 rounded-full">
            Stage {phase.number} of 0{lifeStages.length} · {phase.tagline}
          </span>
        </div>

        {/* Stage Switcher Pills */}
        <nav aria-label="Age journey stages" className="flex flex-wrap gap-2 mb-8">
          {lifeStages.map((p) => (
            <Link
              key={p.id}
              to={`/life-stage/${p.id}`}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                p.id === phase.id
                  ? 'bg-[#673AB7] text-white border-[#673AB7]'
                  : 'bg-white text-gray-700 border-purple-100 hover:bg-[#EDE7F6] hover:text-[#673AB7]'
              }`}
            >
              {p.number}. {p.ageRange}
            </Link>
          ))}
        </nav>

        {/* Hero Card */}
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-purple-100 mb-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE7F6] text-[#673AB7] px-3.5 py-1 text-xs font-extrabold">
              <Sparkles size={14} className="text-[#A45EAF]" />
              {phase.ageRange}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#A45EAF]">
              {phase.tagline}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-[#673AB7] mb-4">
            {phase.title}
          </h1>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-4xl">
            {phase.heroSummary}
          </p>

          {/* Key Opportunities */}
          <div className="mt-8 bg-[#FAF7F2] rounded-2xl p-6 border border-[#E7C2ED]/60">
            <h2 className="text-lg font-extrabold text-[#673AB7] mb-3 flex items-center gap-2">
              <Sparkles size={18} className="text-[#A45EAF]" />
              Relevant Focus &amp; Opportunities at This Stage
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
              {phase.focus.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#673AB7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Government Schemes & Scholarships */}
        <section className="mb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#673AB7]">
                Government Schemes &amp; Scholarships
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Based on Shshkti&apos;s NGO Financial Access Guide 2026–27 and verified scholarship listings. Items marked CHECK or UNVERIFIED require confirmation on the official portal.
              </p>
            </div>
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#673AB7] hover:underline"
            >
              <Award size={15} />
              Search All Scholarships →
            </Link>
          </div>

          <div role="tablist" aria-label="Stage schemes and scholarships" className="flex flex-wrap gap-2 mb-6">
            <button
              type="button"
              role="tab"
              aria-selected={stageTab === 'curated'}
              onClick={() => setStageTab('curated')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                stageTab === 'curated'
                  ? 'bg-[#673AB7] text-white'
                  : 'bg-[#EDE7F6] text-[#5E35B1] hover:bg-[#D1C4E9]'
              }`}
            >
              <span>Core Stage Schemes</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${stageTab === 'curated' ? 'bg-white/20 text-white' : 'bg-white text-[#673AB7]'}`}>
                {matchedSchemes.length + phase.additionalPrograms.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageTab === 'scholarships'}
              onClick={() => setStageTab('scholarships')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                stageTab === 'scholarships'
                  ? 'bg-[#673AB7] text-white'
                  : 'bg-[#EDE7F6] text-[#5E35B1] hover:bg-[#D1C4E9]'
              }`}
            >
              <span>Scholarships for This Stage</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${stageTab === 'scholarships' ? 'bg-white/20 text-white' : 'bg-white text-[#673AB7]'}`}>
                {stageScholarships.length}
              </span>
            </button>
          </div>

          {stageTab === 'curated' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matchedSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <span className="text-xs font-bold uppercase bg-purple-100 text-purple-700 px-2.5 py-1 rounded">
                      {scheme.type} · {scheme.category}
                    </span>
                    <StatusBadge status={scheme.status} />
                  </div>
                  <h3 className="text-xl font-bold text-[#673AB7] mb-2">{scheme.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{scheme.description}</p>
                  <div className="space-y-1.5 text-sm text-gray-600">
                    <p><strong className="text-gray-800">Eligibility:</strong> {scheme.eligibility}</p>
                    <p><strong className="text-gray-800">Benefits:</strong> {scheme.benefits}</p>
                    <p><strong className="text-gray-800">Application:</strong> {scheme.applicationProcess}</p>
                    <p><strong className="text-gray-800">Deadline:</strong> {scheme.deadline}</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/scheme/${scheme.id}`}
                    className="text-sm font-bold text-[#673AB7] hover:underline"
                  >
                    Full Scheme Details →
                  </Link>
                  <a
                    href={scheme.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E5A36] hover:underline"
                  >
                    Official Portal <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}

            {phase.additionalPrograms.map((prog) => (
              <div
                key={prog.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <span className="text-xs font-bold uppercase bg-[#E8F3E8] text-[#2E5A36] px-2.5 py-1 rounded">
                      {prog.category}
                    </span>
                    <StatusBadge status={prog.verified ? 'VERIFIED' : 'UNVERIFIED'} />
                  </div>
                  <h3 className="text-xl font-bold text-[#673AB7] mb-2">{prog.name}</h3>
                  <div className="space-y-1.5 text-sm text-gray-600">
                    <p><strong className="text-gray-800">Benefits:</strong> {prog.benefit}</p>
                    <p><strong className="text-gray-800">Eligibility:</strong> {prog.eligibility}</p>
                    <p><strong className="text-gray-800">How to Access:</strong> {prog.application}</p>
                  </div>
                  {prog.verificationNote && (
                    <p className={`mt-3 text-xs rounded-xl px-3 py-2 border ${
                      prog.verified
                        ? 'bg-green-50 text-green-800 border-green-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}>
                      {prog.verificationNote}
                    </p>
                  )}
                </div>

                {prog.officialLink && (
                  <div className="mt-5 pt-4 border-t border-gray-100 flex justify-end">
                    <a
                      href={prog.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E5A36] hover:underline"
                    >
                      Official Portal <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-purple-100 text-center">
              <p className="text-gray-600 text-sm mb-4">
                {stageScholarships.length
                  ? `${stageScholarships.length} scholarships match this life stage.`
                  : 'Browse the full scholarship directory to see opportunities and filter by education stage.'}
              </p>
              <Link
                to="/scholarships"
                className="inline-block bg-[#673AB7] text-white font-bold text-sm px-6 py-2.5 rounded-xl hover:bg-purple-800 transition-colors"
              >
                Browse Scholarship Directory →
              </Link>
            </div>
          )}
        </section>

        {/* Pillar Grid: Education, Healthcare, Financial Support, Employment & Skills */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
            <h2 className="text-xl font-bold text-[#673AB7] mb-4 flex items-center gap-2">
              <BookOpen size={20} /> Educational Assistance
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {phase.educationAssistance.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#673AB7] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
            <h2 className="text-xl font-bold text-[#673AB7] mb-4 flex items-center gap-2">
              <HeartPulse size={20} /> Healthcare &amp; Wellbeing Benefits
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {phase.healthcareBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#2E5A36] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
            <h2 className="text-xl font-bold text-[#673AB7] mb-4 flex items-center gap-2">
              <Landmark size={20} /> Financial Support
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {phase.financialSupport.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#A45EAF] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
            <h2 className="text-xl font-bold text-[#673AB7] mb-4 flex items-center gap-2">
              <Briefcase size={20} /> Employment &amp; Skill Development
            </h2>
            {phase.employmentSkills.length > 0 ? (
              <ul className="space-y-2.5 text-sm text-gray-700">
                {phase.employmentSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#673AB7] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-600 leading-relaxed">{phase.employmentNote}</p>
            )}
          </div>
        </section>

        {/* Legal Rights & Protection */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#673AB7] mb-6 flex items-center gap-2">
            <Scale size={24} /> Legal Rights &amp; Protection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {phase.legalRights.map((right) => (
              <div
                key={right.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100"
              >
                <p className="text-xs font-bold uppercase text-[#A45EAF] mb-1">{right.law}</p>
                <h3 className="text-lg font-bold text-[#673AB7] mb-2">{right.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{right.description}</p>
                <p className="text-xs font-bold text-red-600">Helpline: {right.helpline}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility, Application & Official Links */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 bg-[#EDE7F6] rounded-3xl p-7 border border-purple-200">
            <h2 className="text-2xl font-bold text-[#673AB7] mb-4">
              Eligibility &amp; Application Information
            </h2>
            <ul className="space-y-3 text-sm text-gray-800">
              {phase.eligibilityAndApplication.map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#673AB7] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
              <ShieldAlert size={18} className="shrink-0 text-amber-700 mt-0.5" />
              <p>
                <strong>Scam Safety &amp; Verification:</strong> No genuine government scheme or scholarship charges a fee or asks for your OTP/PIN. Always confirm current eligibility, amounts, and deadlines on the official portal before applying.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-7 shadow-sm border border-purple-100">
            <h2 className="text-xl font-bold text-[#673AB7] mb-4">Official Government Links</h2>
            <ul className="space-y-2.5 mb-6">
              {phase.officialLinks.map((link) => (
                <li key={link.url + link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EDE7F6] text-sm font-bold text-[#2E5A36] hover:text-[#673AB7] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={14} className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-500 mb-3">
              Key Helplines
            </h3>
            <ul className="space-y-2 text-xs text-gray-700">
              {phase.relevantHelplines.map((h) => (
                <li key={h.number} className="flex items-start gap-2">
                  <Phone size={13} className="text-[#673AB7] shrink-0 mt-0.5" />
                  <span>
                    <strong>{h.number}:</strong> {h.purpose}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Resources & Stage Navigation */}
        <section className="bg-white rounded-3xl p-7 shadow-sm border border-purple-100 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#673AB7] mb-1">Related Shshkti Resources</h2>
              <p className="text-sm text-gray-600">Continue exploring verified guides and interactive tools across Shshkti.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {phase.relatedRoutes.map((route) => (
                <Link
                  key={route.to}
                  to={route.to}
                  className="bg-[#EDE7F6] text-[#673AB7] font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-[#D1C4E9] transition-colors"
                >
                  {route.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Previous / Next Life Stage */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          {prevPhase ? (
            <Link
              to={`/life-stage/${prevPhase.id}`}
              className="flex-1 bg-white rounded-2xl p-5 border border-purple-100 hover:border-[#A45EAF] transition-colors flex items-center gap-3"
            >
              <ArrowLeft size={18} className="text-[#673AB7] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">Previous Stage</p>
                <p className="font-bold text-[#673AB7]">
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
              className="flex-1 bg-white rounded-2xl p-5 border border-purple-100 hover:border-[#A45EAF] transition-colors flex items-center justify-end gap-3 text-right"
            >
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">Next Stage</p>
                <p className="font-bold text-[#673AB7]">
                  {nextPhase.title} ({nextPhase.ageRange})
                </p>
              </div>
              <ArrowRight size={18} className="text-[#673AB7] shrink-0" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
