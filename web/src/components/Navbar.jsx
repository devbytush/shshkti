import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, Search, Bookmark, ChevronDown } from 'lucide-react';
import { rights } from '../data/schemes';
import { useSchemeCatalog } from '../data/schemeCatalog';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../utils/bookmarks';
import ShshktiLogo from './ShshktiLogo';

const links = [
  ['Schemes', '/schemes'],
  ['Scholarships', '/scholarships'],
  ['Education', '/education'],
  ['Rights and help', '/rights'],
  ['Money tools', '/finance'],
  ['Health & Wellness', '/health'],
  ['Skills & Entrepreneurship', '/entrepreneurship'],
  ['About Us', '/about'],
];
const primaryLinks = links.slice(0, 5);
const moreLinks = links.slice(5);

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openMore, setOpenMore] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { bookmarks } = useBookmarks();
  const { language, toggleLanguage, t } = useLanguage();
  const { schemes: catalogSchemes, error: catalogError } = useSchemeCatalog(searchOpen);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const capsuleRef = useRef(null);

  useEffect(() => {
    setOpenMenu(false);
    setOpenMore(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setQuery('');
        return;
      }
      if (e.key === 'Escape') {
        setOpenMenu(false);
        setOpenMore(false);
        setSearchOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (capsuleRef.current && !capsuleRef.current.contains(e.target)) {
        setOpenMore(false);
        setOpenMenu(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery.length > 1 ? [
    ...catalogSchemes
      .filter((s) =>
        [s.name, s.category, s.description, s.eligibility]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      )
      .slice(0, 5)
      .map((s) => ({ title: s.name, to: `/scheme/${s.id}`, tag: s.category })),
    ...rights
      .filter((r) =>
        [r.title, r.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      )
      .slice(0, 3)
      .map((r) => ({ title: r.title, to: '/rights', tag: 'Rights' })),
  ] : [];

  const linkClass = ({ isActive }) =>
    `sh-nav-link ${isActive ? 'is-active' : ''}`;

  const setLangIfNeeded = (targetLang) => {
    if (language !== targetLang) toggleLanguage();
  };

  return (
    <header className="sh-header-dock">
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className={`sh-nav-capsule ${scrolled ? 'is-scrolled' : ''}`} ref={capsuleRef}>
        <div className="flex items-center justify-between gap-2 lg:gap-3 xl:gap-4 min-h-[38px]">
          <Link to="/" className="sh-logo-link shrink-0 lg:pl-1 inline-flex items-center" aria-label={t('Shshkti home')}>
            <ShshktiLogo size={36} />
          </Link>

          <nav className="hidden lg:flex items-center justify-center flex-nowrap gap-0.5 xl:gap-1 min-w-0" aria-label={t('Primary navigation')}>
            {primaryLinks.map(([label, to]) => (
              <NavLink
                key={to + label}
                to={to}
                className={({ isActive }) => `${linkClass({ isActive })} shrink-0 lg:!px-2.5 xl:!px-3 lg:text-[13.5px] xl:text-[14px]`}
              >
                {t(label)}
              </NavLink>
            ))}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setOpenMore((open) => !open)}
                aria-expanded={openMore}
                className="sh-nav-link inline-flex items-center gap-1 shrink-0 lg:!px-2.5 xl:!px-3 lg:text-[13.5px] xl:text-[14px]"
              >
                {t('More')} <ChevronDown size={14} className={openMore ? 'rotate-180 transition-transform' : 'transition-transform'} />
              </button>
              {openMore && (
                <div className="sh-dropdown-pop absolute left-0 top-full mt-3 w-60 rounded-[18px] border border-[var(--line)] bg-white p-2 shadow-[0_18px_40px_rgba(59,10,36,0.16)] z-50">
                  {moreLinks.map(([label, to]) => (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={() => setOpenMore(false)}
                      className={({ isActive }) =>
                        `block rounded-[12px] px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[var(--plum1)] text-[var(--plum9)]'
                            : 'text-[var(--muted)] hover:bg-[var(--plum0)] hover:text-[var(--plum9)]'
                        }`
                      }
                    >
                      {t(label)}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="ml-auto lg:ml-0 flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => { setSearchOpen(!searchOpen); setQuery(''); }}
              aria-label={t('Search')}
              aria-expanded={searchOpen}
              title="Search (Ctrl+K)"
              className="sh-iconbtn is-search"
            >
              <Search size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/schemes?tab=saved')}
              aria-label={`${bookmarks.length} ${t('Saved')}`}
              title={t('Your saved schemes')}
              className="sh-iconbtn is-bookmark hidden sm:grid"
            >
              <Bookmark size={18} aria-hidden="true" />
              {bookmarks.length > 0 && <span className="sh-count">{bookmarks.length}</span>}
            </button>

            <div className="sh-lang" role="group" aria-label="Language">
              <button
                type="button"
                onClick={() => setLangIfNeeded('EN')}
                aria-pressed={language === 'EN'}
                lang="en"
                title={t('Switch language to English')}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLangIfNeeded('HI')}
                aria-pressed={language === 'HI'}
                lang="hi"
                title={t('Switch language to Hindi')}
              >
                हिं
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOpenMenu(!openMenu)}
              aria-label={t('Toggle menu')}
              aria-expanded={openMenu}
              className="sh-iconbtn is-menu lg:hidden"
            >
              {openMenu ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="mt-3 pt-3 border-t border-[var(--line)] relative">
            <div className="relative">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--plum6)]" aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={t('Search schemes, scholarships, rights… e.g. Sukanya, PMMVY, Pragati')}
                className="w-full border-[1.5px] border-[var(--line)] rounded-full pl-11 pr-20 py-2.5 text-[var(--ink)] bg-[var(--page)] focus:outline-none focus:border-[var(--plum6)]"
                aria-label={t('Global search')}
              />
              <span className="hidden sm:inline-flex items-center gap-1 absolute right-3.5 top-1/2 -translate-y-1/2">
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t('Clear search')}
                    className="text-[var(--muted)] hover:text-[var(--plum9)]"
                  >
                    <X size={16} />
                  </button>
                ) : (
                  <kbd className="sh-kbd">Esc</kbd>
                )}
              </span>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('Clear search')}
                  className="sm:hidden absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--plum9)]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            {catalogError && (
              <p className="mt-2 text-sm text-red-700">
                {t('Could not load scraped schemes: {error}', { error: catalogError.message })}
              </p>
            )}
            {normalizedQuery.length > 1 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white shadow-[0_18px_40px_rgba(59,10,36,0.16)] rounded-[20px] border border-[var(--line)] overflow-hidden z-50">
                {results.length ? results.map((r, i) => (
                  <Link
                    key={i}
                    to={r.to}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[var(--plum0)] border-b border-[var(--line)] last:border-0"
                  >
                    <span className="font-semibold text-[var(--ink)]">{r.title}</span>
                    <span className="text-xs bg-[var(--plum1)] text-[var(--plum9)] font-bold px-2.5 py-1 rounded-full shrink-0">
                      {t(r.tag)}
                    </span>
                  </Link>
                )) : (
                  <p className="px-5 py-4 text-[var(--muted)] text-sm">
                    {t('No matches for “{query}”. Try “scholarship” or “maternity”.', { query })}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {openMenu && (
          <nav
            className="sh-dropdown-pop lg:hidden mt-3 pt-3 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-1"
            aria-label={t('Mobile navigation')}
          >
            <NavLink to="/" end onClick={() => setOpenMenu(false)} className={linkClass}>
              {t('Home')}
            </NavLink>
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={() => setOpenMenu(false)} className={linkClass}>
                {t(label)}
              </NavLink>
            ))}
            <NavLink to="/schemes?tab=saved" onClick={() => setOpenMenu(false)} className={linkClass}>
              {t('Saved items')} ({bookmarks.length})
            </NavLink>
          </nav>
        )}
      </div>
    </header>
  );
}
