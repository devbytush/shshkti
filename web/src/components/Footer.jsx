import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, Bookmark, ShieldAlert } from 'lucide-react';

const helplines = [
  { number: '112', purpose: 'Emergency — police, fire, ambulance', note: 'Dial first if in danger now.' },
  { number: '181', purpose: 'Women Helpline (Mission Shakti)', note: 'Violence, abandonment, shelter, One Stop Centre referral.' },
  { number: '1098', purpose: 'Child Helpline', note: 'Children in danger, child marriage, child labour.' },
  { number: '15100', purpose: 'NALSA free legal aid', note: 'Free legal services via DLSA for all women.' },
  { number: '1930', purpose: 'Cyber crime helpline', note: 'Report online fraud quickly; also cybercrime.gov.in' },
  { number: '14408 / 1515', purpose: 'PMMVY / POSHAN queries', note: 'Confirm on pmmvy.wcd.gov.in.' },
  { number: '1800 1031', purpose: 'PM-Vidyalaxmi portal help', note: 'Confirm on portal.' },
  { number: '011-430-92248 Ext 116', purpose: 'HDFC ECSS scholarship', note: 'ecss@buddy4study.com; Mon–Fri 10:00–18:00 IST' },
  { number: '0120-6619540', purpose: 'NSP helpdesk', note: 'helpdesk@nsp.gov.in; scholarships.gov.in' },
];

const footerLinks = [
  { group: 'Explore', items: [{ label: 'Explore Schemes', path: '/schemes' }, { label: 'All Scholarships', path: '/scholarships' }, { label: 'Education Funding Guide', path: '/education' }] },
  { group: 'Learn', items: [{ label: 'Know Your Rights', path: '/rights' }, { label: 'Financial Independence', path: '/finance' }, { label: 'Skills & Entrepreneurship', path: '/entrepreneurship' }] },
  { group: 'Health', items: [{ label: 'Health & Wellness', path: '/health' }, { label: 'About Us', path: '/about' }] },
];

export default function Footer() {
  return (
    <footer className="bg-[#673AB7] text-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-6 mb-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-xl font-black text-[#EDE7F6] mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#673AB7] to-[#FF8A65] flex items-center justify-center text-white font-black text-base">S</span>
              SHSHKTI
            </h2>
            <p className="text-[#D1C4E9] text-xs mb-4 max-w-xs leading-relaxed">
              Shshkti — Learn. Discover. Access. Grow.<br />
              Empowering Indian women with verified information on schemes, scholarships, rights and resources.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Globe size={16} />, href: '#' },
                { icon: <Bookmark size={16} />, href: '/schemes' },
                { icon: <ShieldAlert size={16} />, href: '/rights' },
                { icon: <Mail size={16} />, href: '#' }
              ].map(({ icon, href }, i) => (
                <a key={i} href={href} title={icon.props['aria-label']} className="p-2 rounded-full bg-[#5E35B1] text-[#EDE7F6] hover:bg-[#673AB7] transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map(({ group, items }) => (
            <div key={group}>
              <h3 className="text-base font-bold text-[#EDE7F6] mb-3">{group}</h3>
              <ul className="space-y-2 text-xs text-[#D1C4E9]">
                {items.map(({ label, path }) => (
                  <li key={label}>
                    <Link to={path} className="hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-base font-bold text-[#EDE7F6] mb-3">Scheme Categories</h3>
            <ul className="space-y-2 text-xs text-[#D1C4E9]">
              {['Education', 'Employment', 'Entrepreneurship', 'Financial Assistance', 'Healthcare', 'Maternity Benefits', 'Social Security'].map(cat => (
                <li key={cat} className="flex justify-between border-b border-[#5E35B1] py-1 last:border-0">
                  <Link to="/schemes" className="hover:text-white">{cat}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-[rgba(255,255,255,0.15)] mb-6" />

        <div className="bg-[#5E35B1]/60 rounded-2xl p-4 border border-[rgba(255,255,255,0.1)] mb-6">
          <h3 className="text-base font-bold text-[#EDE7F6] mb-3 flex items-center gap-2">
            <Phone size={18} /> Important Helplines
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {helplines.map((h) => (
              <a key={h.number} href={`tel:${h.number.replace(/\s/g, '')}`} className="flex items-center gap-2 px-2 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-xs">
                <span className="w-5 h-5 shrink-0 rounded-full bg-[#FF8A65] text-[#673AB7] font-black text-[9px] flex items-center justify-center">{h.number.split(' ')[0]}</span>
                <div>
                  <p className="text-[#EDE7F6] font-semibold leading-tight">{h.purpose}</p>
                  <p className="text-[#D1C4E9]/80 text-[10px]">{h.note}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="text-center text-xs text-[#D1C4E9] mt-6 leading-relaxed">
          Shshkti Portal — Informational guide based on the Women Empowerment NGO Financial Access Guide 2026–27 (verified 11 Dec 2026).<br />
          Not legal or financial advice. Amounts, deadlines and eligibility can change — always confirm on official portals before applying.<br />
          No genuine scholarship asks for a fee or an OTP. Report fraud: 1930.
        </div>
      </div>
    </footer>
  );
}