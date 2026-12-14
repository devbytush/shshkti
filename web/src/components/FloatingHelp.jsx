import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import { LifeBuoy, Phone, X, ShieldAlert } from 'lucide-react';

export default function FloatingHelp() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  if (pathname === '/') return null;

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Quick help and helplines"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#FF8A65] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
      >
        {open ? <X size={24} /> : <LifeBuoy size={24} />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[92vw] bg-white rounded-2xl shadow-2xl border border-purple-100 p-5">
          <h3 className="font-bold text-[#673AB7] flex items-center gap-2 mb-1"><ShieldAlert size={18} /> Need help right now?</h3>
          <p className="text-xs text-gray-500 mb-4">Free, confidential support. If you are in immediate danger, dial 112 first.</p>
          <div className="space-y-2">
            {[
              ['112', 'Emergency — police, fire, ambulance'],
              ['181', 'Women Helpline — violence, shelter, One Stop Centre'],
              ['1098', 'Child Helpline — child in danger'],
              ['15100', 'Free legal aid (NALSA)'],
              ['1930', 'Cyber fraud reporting'],
            ].map(([num, label]) => (
              <a key={num} href={`tel:${num.replace(/\s/g, '')}`} className="flex items-center gap-3 bg-purple-50 hover:bg-purple-100 rounded-xl p-3 transition-colors">
                <Phone size={16} className="text-[#673AB7]" />
                <span><strong className="text-[#673AB7]">{num}</strong> <span className="text-xs text-gray-600">— {label}</span></span>
              </a>
            ))}
          </div>
          <p className="text-[11px] text-gray-400 mt-4">Never share OTPs or passwords with anyone claiming to offer a scholarship.</p>
        </div>
      )}
    </>
  );
}