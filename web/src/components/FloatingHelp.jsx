import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { LifeBuoy, Phone, X, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingHelp() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (pathname === '/') return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={t('Quick help and helplines')}
        aria-expanded={open}
        style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }}
        className="fixed right-4 z-50 w-11 h-11 sm:w-auto sm:px-4 rounded-full bg-[var(--safe)] text-white ring-2 ring-white/85 shadow-[0_8px_20px_rgba(15,118,110,0.34)] flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-95 transition-transform duration-150 font-semibold text-sm"
      >
        {open ? <X size={19} /> : <LifeBuoy size={19} />}
        <span className="hidden sm:inline">{t('Help')}</span>
      </button>
      {open && (
        <div
          style={{ bottom: 'calc(72px + env(safe-area-inset-bottom, 0px))' }}
          className="sh-popover-pop fixed right-4 z-50 w-80 max-w-[92vw] bg-white rounded-[20px] shadow-[0_20px_48px_rgba(59,10,36,0.22)] border border-[var(--line)] p-5"
        >
          <h3 className="font-bold text-[var(--plum9)] flex items-center gap-2 mb-1 text-lg">
            <ShieldAlert size={18} className="text-[var(--safe)]" /> {t('Need help right now?')}
          </h3>
          <p className="text-xs text-[var(--muted)] mb-4">
            {t('Free, confidential support. If you are in immediate danger, dial 112 first.')}
          </p>
          <div className="space-y-2">
            {[
              ['112', 'Emergency — police, fire, ambulance'],
              ['181', 'Women Helpline — violence, shelter, One Stop Centre'],
              ['1098', 'Child Helpline — child in danger'],
              ['15100', 'Free legal aid (NALSA)'],
              ['1930', 'Cyber fraud reporting'],
            ].map(([num, label]) => (
              <a
                key={num}
                href={`tel:${num.replace(/\s/g, '')}`}
                className="flex items-center gap-3 bg-[#E6F4F1] hover:bg-[#D9F0EC] rounded-xl p-3 transition-colors"
              >
                <Phone size={16} className="text-[var(--safe)] shrink-0" />
                <span>
                  <strong className="text-[#0B4F49]">{num}</strong>{' '}
                  <span className="text-xs text-[#27524D]">— {t(label)}</span>
                </span>
              </a>
            ))}
          </div>
          <p className="text-[11px] text-[var(--muted)] mt-4">
            {t('Never share OTPs or passwords with anyone claiming to offer a scholarship.')}
          </p>
        </div>
      )}
    </>
  );
}
