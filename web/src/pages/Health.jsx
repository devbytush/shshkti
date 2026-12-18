import { Link } from 'react-router-dom';
import { Phone, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const topics = [
  { title: 'Menstrual Health', text: 'Awareness, counselling and sanitary-product access via ASHA, ANM, school health teams and Anganwadi centres. Visit your nearest health sub-centre or school health team.' },
  { title: 'Nutrition & Anaemia Prevention', text: 'POSHAN 2.0 and Saksham Anganwadi provide supplementary nutrition, growth monitoring, adolescent girls\' nutrition, anaemia screening and IFA supplementation at the nearest Anganwadi Centre.' },
  { title: 'Maternal Health — PMMVY', text: '₹5,000 for the first living child (₹3,000 + ₹2,000) and ₹6,000 for a second child if a girl (born on/after 1 Apr 2022) for eligible categories. Apply early — time limits after birth apply. Portal: pmmvy.wcd.gov.in, helpline 14408 / 1515 (confirm on portal).' },
  { title: 'Janani Suraksha Yojana', text: 'Cash support for institutional delivery for eligible women through ASHA / nearest health facility.' },
  { title: 'Mental Wellbeing', text: 'One Stop Centres (Mission Shakti) provide medical, police, legal, shelter and counselling support. Women Helpline: 181. In an emergency, dial 112.' },
  { title: 'Preventive Healthcare Cover', text: 'Ayushman Bharat PM-JAY provides health cover up to ₹5 lakh per family per year for eligible families. Check eligibility at pmjay.gov.in.' },
];

export default function Health() {
  const { t } = useLanguage();

  return (
    <main id="main" className="wrap py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-[clamp(30px,4.2vw,46px)] font-extrabold text-[var(--plum9)] mb-4">
          {t('Health & Wellness')}
        </h1>
        <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl mx-auto">
          {t('Accessible, verified information on menstrual health, nutrition, maternal health, preventive care and mental wellbeing.')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {topics.map((topic, idx) => (
          <article key={topic.title} className={`sh-card ${idx % 2 === 1 ? 'is-gold-accent' : ''}`}>
            <h3 className="text-lg font-extrabold text-[var(--plum9)] mb-2">{t(topic.title)}</h3>
            <p className="text-[var(--muted)] text-sm leading-relaxed">{t(topic.text)}</p>
          </article>
        ))}
      </div>

      <section className="sh-safety">
        <span className="sh-safety-tile">
          <Shield size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display font-extrabold">{t('Need Support Right Now?')}</h2>
          <p className="text-sm md:text-base mt-1">
            {t('Emergency:')} <strong>112</strong> · {t('Women Helpline (Mission Shakti, One Stop Centres):')} <strong>181</strong> · {t('Child Helpline:')} <strong>1098</strong>
          </p>
        </div>
        <div className="ml-auto flex gap-2.5 flex-wrap">
          <a className="sh-btn-safe" href="tel:112"><Phone size={16} aria-hidden="true" /> 112</a>
          <a className="sh-btn-safe" href="tel:181"><Phone size={16} aria-hidden="true" /> 181</a>
          <Link to="/rights" className="sh-btn sh-btn-ghost">{t('Know Your Rights')}</Link>
        </div>
      </section>
    </main>
  );
}
