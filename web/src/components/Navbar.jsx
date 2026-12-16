import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Search, Globe, Bookmark } from 'lucide-react';
import { rights } from '../data/schemes';
import { useSchemeCatalog } from '../data/schemeCatalog';

const links = [
  ['Home', '/'],
  ['Explore Schemes', '/schemes'],
  ['Scholarships', '/scholarships'],
  ['Education', '/education'],
  ['Know Your Rights', '/rights'],
  ['Financial Independence', '/finance'],
  ['Health & Wellness', '/health'],
  ['About Us', '/about'],
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('EN');
  const [bookmarked, setBookmarked] = useState(() => {
    try { return JSON.parse(localStorage.getItem('udaan-bookmarks') || '[]'); } catch { return []; }
  });
  const { schemes: catalogSchemes, error: catalogError } = useSchemeCatalog(searchOpen);
  const navigate = useNavigate();

  const results = query.length > 1 ? [
    ...catalogSchemes.filter(s => (s.name + ' ' + s.category + ' ' + s.description + ' ' + s.eligibility).toLowerCase().includes(query.toLowerCase())).slice(0, 5).map(s => ({ title: s.name, to: `/scheme/${s.id}`, tag: s.category })),
    ...rights.filter(r => (r.title + ' ' + r.description).toLowerCase().includes(query.toLowerCase())).slice(0, 3).map(r => ({ title: r.title, to: '/rights', tag: 'Rights' })),
  ] : [];

  const linkClass = ({ isActive }) =>
    `px-1.5 py-2 rounded-full text-[11px] font-bold whitespace-nowrap transition-colors ${isActive ? 'bg-[#673AB7] text-white' : 'text-gray-700 hover:bg-[#EDE7F6] hover:text-[#673AB7]'}`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 gap-2">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Shshkti home">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#673AB7] to-[#FF8A65] flex items-center justify-center text-white font-black text-xl">S</span>
          <span className="leading-tight">
            <span className="block font-black text-[#673AB7] text-xl tracking-wide">SHSHKTI</span>
            <span className="hidden xl:block text-[10px] text-gray-500 font-bold -mt-1">Learn · Discover · Access · Grow</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-0" aria-label="Primary">
          {links.map(([label, to]) => (
            <NavLink
              key={to + label}
              to={to}
              end={to === '/'}
              className={linkClass}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button onClick={() => { setSearchOpen(!searchOpen); setQuery(''); }} aria-label="Search" className="p-2 rounded-full hover:bg-[#EDE7F6] text-[#673AB7]"><Search size={20} /></button>
          <button onClick={() => setLang(lang === 'EN' ? 'HI' : 'EN')} aria-label="Language (UI placeholder)" title="Hindi interface — UI placeholder" className="flex items-center gap-1 px-2 py-2 rounded-full hover:bg-[#EDE7F6] text-[#673AB7] font-bold text-sm"><Globe size={18} />{lang}</button>
          <button onClick={() => navigate('/schemes')} aria-label={`Bookmarked schemes: ${bookmarked.length}`} title="Your saved schemes" className="relative p-2 rounded-full hover:bg-[#EDE7F6] text-[#673AB7]">
            <Bookmark size={20} />
            {bookmarked.length > 0 && <span className="absolute -top-0.5 -right-0.5 bg-[#FF8A65] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">{bookmarked.length}</span>}
          </button>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-full hover:bg-[#EDE7F6] text-[#673AB7]"
          >
            {openMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-purple-100 bg-white">
          <div className="max-w-3xl mx-auto px-4 py-4 relative">
            <input
              autoFocus value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search schemes, scholarships, rights… e.g. Sukanya, PMMVY, Pragati"
              className="w-full border-2 border-purple-200 rounded-2xl px-5 py-3 focus:outline-none focus:border-[#673AB7]"
              aria-label="Global search"
            />
            {catalogError && <p className="mt-2 text-sm text-red-700">Could not load scraped schemes: {catalogError.message}</p>}
            {query.length > 1 && (
              <div className="absolute left-4 right-4 top-full bg-white shadow-xl rounded-2xl border border-purple-100 overflow-hidden z-50">
                {results.length ? results.map((r, i) => (
                  <Link key={i} to={r.to} onClick={() => setSearchOpen(false)} className="flex justify-between px-5 py-3 hover:bg-[#EDE7F6] border-b border-purple-50 last:border-0">
                    <span className="font-semibold text-gray-800">{r.title}</span>
                    <span className="text-xs bg-purple-100 text-[#673AB7] font-bold px-2 py-1 rounded-full">{r.tag}</span>
                  </Link>
                )) : <p className="px-5 py-4 text-gray-500 text-sm">No matches for “{query}”. Try “scholarship” or “maternity”.</p>}
              </div>
            )}
          </div>
        </div>
      )}

      {openMenu && (
        <nav className="lg:hidden border-t border-purple-100 bg-white px-4 py-3 grid grid-cols-2 gap-1" aria-label="Mobile">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpenMenu(false)} className={linkClass}>{label}</NavLink>
          ))}
          {lang === 'HI' && <p className="col-span-2 text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2 mt-1">हिन्दी इंटरफ़ेस जल्द आ रहा है — यह केवल UI placeholder है। (Full Hindi translation coming soon.)</p>}
        </nav>
      )}
    </header>
  );
}