import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, GraduationCap, Heart, Landmark, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { states } from '../data/schemes';

const ROLES = [
  { value: 'student', label: 'A student', age: '19-25' },
  { value: 'work', label: 'Looking for work', age: '26-40' },
  { value: 'business', label: 'Starting a business', age: '26-40' },
  { value: 'homemaker', label: 'A homemaker', age: '26-40' },
  { value: 'senior', label: 'A senior citizen', age: '60+' },
];

const NEEDS = [
  { value: 'education', label: 'Education costs' },
  { value: 'finance', label: 'A loan or savings' },
  { value: 'health', label: 'Health' },
  { value: 'skills', label: 'Skills and jobs' },
  { value: 'rights', label: 'Legal aid and rights' },
];

export default function Hero() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const artRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [role, setRole] = useState('student');
  const [need, setNeed] = useState('education');
  const [selectedState, setSelectedState] = useState('All India');

  const handlePointerMove = (e) => {
    if (!artRef.current) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    artRef.current.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    artRef.current.style.setProperty('--my', ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) {
      navigate('/schemes');
      return;
    }
    if (/scholarship|fellowship|pragati|merit|kanya|post-?matric|pre-?matric/i.test(q)) {
      navigate(`/scholarships?q=${encodeURIComponent(q)}`);
    } else {
      navigate(`/schemes?q=${encodeURIComponent(q)}`);
    }
  };

  const handleFinderSubmit = (e) => {
    e.preventDefault();
    const roleMeta = ROLES.find((r) => r.value === role);
    const params = new URLSearchParams();
    if (selectedState && selectedState !== 'All India') {
      params.set('state', selectedState);
    }

    if (need === 'education') {
      if (role === 'student') params.set('stage', 'Undergraduate');
      const qs = params.toString();
      navigate(qs ? `/scholarships?${qs}` : '/scholarships');
      return;
    }
    if (need === 'rights') {
      navigate('/rights');
      return;
    }
    if (need === 'finance') {
      params.set('tab', 'loans');
    } else if (need === 'health') {
      params.set('category', 'Health, Maternity & Nutrition');
    } else if (need === 'skills') {
      params.set('category', 'Entrepreneurship & Employment');
    }
    if (roleMeta?.age && need !== 'finance') {
      params.set('age', roleMeta.age);
    }
    const qs = params.toString();
    navigate(qs ? `/schemes?${qs}` : '/schemes');
  };

  return (
    <section className="sh-hero" onPointerMove={handlePointerMove}>
      <div className="wrap sh-hero-grid">
        <div>
          <p className="sh-rotor">
            <span>{t('Browse')}</span>
            <span className="sh-rot" aria-hidden="true">
              <span>{t('scholarships')}</span>
              <span>{t('education loans')}</span>
              <span>{t('government schemes')}</span>
              <span>{t('legal help')}</span>
            </span>
          </p>

          <h1>
            {t('Schemes, scholarships and rights for ')}
            <span className="sh-hl">{t('every woman')}</span>
          </h1>

          <p className="sh-hero-lead">
            {t('Government schemes, scholarships, loans and legal help for women and families, explained in plain language with links to official sources.')}
          </p>

          <form className="sh-hero-search" onSubmit={handleHeroSearch} role="search">
            <label className="sr-only" htmlFor="hero-search-input">{t('Search')}</label>
            <input
              id="hero-search-input"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('Search schemes, scholarships, rights')}
            />
            <button type="submit" className="sh-btn sh-btn-gold">
              {t('Search')}
            </button>
          </form>

          <div className="sh-topics">
            <Link to="/scholarships">{t('Scholarships')}</Link>
            <Link to="/education">{t('Education loans')}</Link>
            <Link to="/rights">{t('Helplines')}</Link>
            <Link to="/schemes?category=Health%2C+Maternity+%26+Nutrition">{t('Maternity benefits')}</Link>
            <Link to="/entrepreneurship">{t('Skill training')}</Link>
          </div>

          <div className="sh-facts">
            <span><Check size={18} aria-hidden="true" /><span>{t('Official links on every listing')}</span></span>
            <span><Check size={18} aria-hidden="true" /><span>{t('Free to use')}</span></span>
            <span><Check size={18} aria-hidden="true" /><span>{t('Hindi and English')}</span></span>
          </div>
        </div>

        <div className="sh-art" ref={artRef}>
          <svg className="sh-mandala" viewBox="-260 -260 520 520" aria-hidden="true">
            <g className="sh-m1" fill="rgba(255,255,255,.035)" stroke="rgba(255,214,130,.32)" strokeWidth="1.2">
              {Array.from({ length: 16 }, (_, idx) => (
                <path key={idx} transform={`rotate(${idx * 22.5})`} d="M0 0C-46 -75 -46 -188 0 -250C46 -188 46 -75 0 0Z" />
              ))}
            </g>
            <g className="sh-m2" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="1">
              {Array.from({ length: 8 }, (_, idx) => (
                <path key={idx} transform={`rotate(${22.5 + idx * 45})`} d="M0 0C-40 -57 -40 -142 0 -190C40 -142 40 -57 0 0Z" />
              ))}
            </g>
            <circle r="150" fill="none" stroke="rgba(255,214,130,.22)" strokeDasharray="2 7" strokeLinecap="round" />
          </svg>

          <span className="sh-float f1" aria-hidden="true">
            <i><GraduationCap size={17} /></i>
            <b>{t('Scholarship')}</b>
            <u /><u className="short" />
          </span>
          <span className="sh-float f2" aria-hidden="true">
            <i><Landmark size={17} /></i>
            <b>{t('Scheme')}</b>
            <u /><u className="short" />
          </span>
          <span className="sh-float f3" aria-hidden="true">
            <i><Shield size={17} /></i>
            <b>{t('Legal aid')}</b>
            <u /><u className="short" />
          </span>
          <span className="sh-float f4" aria-hidden="true">
            <i><Heart size={17} /></i>
            <b>{t('Health')}</b>
            <u /><u className="short" />
          </span>

          <svg
            className="sh-heroart"
            viewBox="0 0 520 420"
            role="img"
            aria-label="Women climbing steps toward a rising sun, with a lotus blooming beside them"
          >
            <path d="M40 420V210a220 220 0 0 1 440 0v210z" fill="#FCE4EC" />
            <path d="M110 420V220a150 150 0 0 1 300 0v200z" fill="#B02A63" />
            <g className="sh-rays" stroke="#FFF1CC" strokeWidth="3" strokeLinecap="round">
              {Array.from({ length: 12 }, (_, idx) => (
                <line key={idx} x1="260" y1="76" x2="260" y2="60" transform={`rotate(${idx * 30} 260 150)`} />
              ))}
            </g>
            <circle className="sh-sun" cx="260" cy="150" r="46" fill="#E8A100" />
            <rect x="60" y="360" width="400" height="60" rx="6" fill="#3B0A24" />
            <rect className="sh-st sh-s1" x="80" y="330" width="120" height="30" fill="#7A1B49" />
            <rect className="sh-st sh-s2" x="200" y="300" width="120" height="60" fill="#7A1B49" />
            <rect className="sh-st sh-s3" x="320" y="270" width="120" height="90" fill="#7A1B49" />
            <g className="sh-fig sh-g1">
              <circle cx="140" cy="262" r="16" fill="#FFF1CC" />
              <path d="M118 330v-34a22 22 0 0 1 44 0v34z" fill="#E8A100" />
            </g>
            <g className="sh-fig sh-g2">
              <circle cx="260" cy="232" r="17" fill="#FFF1CC" />
              <path d="M236 300v-36a24 24 0 0 1 48 0v36z" fill="#fff" />
            </g>
            <g className="sh-fig sh-g3">
              <circle cx="380" cy="202" r="16" fill="#FFF1CC" />
              <path d="M358 270v-34a22 22 0 0 1 44 0v34z" fill="#2BB3A3" />
            </g>
            <g className="sh-lotus" transform="translate(482 410) scale(.7)">
              <g transform="rotate(-62)"><path className="sh-pt" d="M0 0C-16-20-16-50 0-66C16-50 16-20 0 0Z" fill="#D63F7D" /></g>
              <g transform="rotate(62)"><path className="sh-pt" d="M0 0C-16-20-16-50 0-66C16-50 16-20 0 0Z" fill="#D63F7D" /></g>
              <g transform="rotate(-30)"><path className="sh-pt" d="M0 0C-18-24-18-58 0-76C18-58 18-24 0 0Z" fill="#F2709C" /></g>
              <g transform="rotate(30)"><path className="sh-pt" d="M0 0C-18-24-18-58 0-76C18-58 18-24 0 0Z" fill="#F2709C" /></g>
              <path className="sh-pt" d="M0 0C-18-26-18-64 0-86C18-64 18-26 0 0Z" fill="#FFD166" />
            </g>
            <g fill="#FFF1CC">
              <circle className="sh-tw" cx="90" cy="150" r="3" />
              <circle className="sh-tw d2" cx="430" cy="120" r="3" />
              <circle className="sh-tw d3" cx="150" cy="90" r="2.5" />
              <circle className="sh-tw d2" cx="380" cy="60" r="2.5" />
            </g>
          </svg>
        </div>
      </div>

      <div className="wrap sh-finder-wrap">
        <form className="sh-finder" aria-labelledby="fh" onSubmit={handleFinderSubmit}>
          <h2 id="fh">{t('Narrow it down')}</h2>
          <div className="sh-field">
            <label htmlFor="f-role">{t('I am')}</label>
            <select id="f-role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{t(r.label)}</option>
              ))}
            </select>
          </div>
          <div className="sh-field">
            <label htmlFor="f-need">{t('I need help with')}</label>
            <select id="f-need" value={need} onChange={(e) => setNeed(e.target.value)}>
              {NEEDS.map((n) => (
                <option key={n.value} value={n.value}>{t(n.label)}</option>
              ))}
            </select>
          </div>
          <div className="sh-field">
            <label htmlFor="f-state">{t('My state')}</label>
            <select id="f-state" value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
              {states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="sh-btn sh-btn-primary">
            {t('Show matching support')} <ArrowRight size={18} className="sh-ico-arrow" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
