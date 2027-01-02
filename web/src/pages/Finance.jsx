import { useState } from 'react';
import { Calculator, Landmark, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function Finance() {
  const { t } = useLanguage();
  const [savingsCalc, setSavingsCalc] = useState({
    monthlyDeposit: 5000,
    interestRate: 8.2,
    years: 10,
  });

  const [loanCalc, setLoanCalc] = useState({
    loanAmount: 1000000,
    interestRate: 10.5,
    tenureYears: 15,
  });

  const monthlyRate = savingsCalc.interestRate / 100 / 12;
  const n = savingsCalc.years * 12;
  const futureValue =
    monthlyRate > 0 && n > 0
      ? savingsCalc.monthlyDeposit * (((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate) * (1 + monthlyRate))
      : savingsCalc.monthlyDeposit * n;
  const totalDeposited = savingsCalc.monthlyDeposit * n;
  const interestEarned = futureValue - totalDeposited;

  const loanMonthlyRate = loanCalc.interestRate / 100 / 12;
  const loanMonths = loanCalc.tenureYears * 12;
  const emi =
    loanMonthlyRate > 0 && loanMonths > 0
      ? (loanCalc.loanAmount * loanMonthlyRate * Math.pow(1 + loanMonthlyRate, loanMonths)) /
        (Math.pow(1 + loanMonthlyRate, loanMonths) - 1)
      : loanMonths > 0
      ? loanCalc.loanAmount / loanMonths
      : 0;
  const totalPayable = emi * loanMonths;
  const totalInterest = totalPayable - loanCalc.loanAmount;

  return (
    <main id="main" className="wrap py-8 md:py-12">
      <header className="sh-page-hero">
        <h1 className="mb-0">{t('Financial Independence')}</h1>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch mb-12">
        <div className="sh-card h-full flex flex-col min-w-0">
          <span className="sh-kind-pill mb-3 self-start"><Landmark size={15} aria-hidden="true" /> {t('Banking Basics')}</span>
          <ul className="text-[var(--muted)] space-y-2.5 text-sm leading-relaxed">
            <li>• Open an account in your own name with Aadhaar and PAN.</li>
            <li>• Keep your passbook, UPI PIN and OTP private — never share them.</li>
            <li>• Sukanya Samriddhi (8.2% Oct-Dec 2026) for girls under 10 is a savings scheme, not a grant.</li>
            <li>• SCSS deposit for age 60+ currently 8.2% (Oct-Dec 2026).</li>
          </ul>
        </div>
        <div className="sh-card is-gold-accent h-full flex flex-col min-w-0">
          <span className="sh-kind-pill mb-3 self-start"><Calculator size={15} aria-hidden="true" /> {t('Education Loan Maths')}</span>
          <ul className="text-[var(--muted)] space-y-2.5 text-sm leading-relaxed">
            <li>• 0.50% female concession on ₹10 lakh saves about ₹5,000/year.</li>
            <li>• PM-Vidyalaxmi 3% subvention (moratorium) saves about ₹30,000/year per ₹10 lakh.</li>
            <li>• CSIS (income up to ₹4.5 lakh) can cover full moratorium interest.</li>
            <li>• Ask the bank all 12 loan questions before signing.</li>
          </ul>
        </div>
        <div className="sh-card h-full flex flex-col min-w-0">
          <span className="sh-kind-pill mb-3 self-start"><ShieldCheck size={15} aria-hidden="true" /> {t('Digital Payment Safety')}</span>
          <ul className="text-[var(--muted)] space-y-2.5 text-sm leading-relaxed">
            <li>• Verify the receiver name before sending money on UPI.</li>
            <li>• Never scan a QR code to "receive" money — you will be charged.</li>
            <li>• Report fraud immediately on helpline 1930.</li>
            <li>• No genuine scholarship asks for a processing fee.</li>
          </ul>
        </div>
      </section>

      {/* Savings Calculator */}
      <Reveal className="mb-10">
        <section>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-4">
            {t('Savings Calculator (Sukanya / SCSS style)')}
          </h2>
          <div className="bg-white rounded-[20px] p-5 sm:p-6 md:p-8 border-[1.5px] border-[var(--line)] grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            <div className="flex flex-col justify-center space-y-4 min-w-0">
              <div className="sh-field">
                <label htmlFor="sav-deposit">{t('Monthly Deposit (₹)')}</label>
                <input
                  id="sav-deposit"
                  type="number"
                  value={savingsCalc.monthlyDeposit}
                  onChange={(e) => setSavingsCalc({ ...savingsCalc, monthlyDeposit: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="sh-field">
                <label htmlFor="sav-rate">{t('Interest Rate (% p.a.)')}</label>
                <input
                  id="sav-rate"
                  type="number"
                  step="0.1"
                  value={savingsCalc.interestRate}
                  onChange={(e) => setSavingsCalc({ ...savingsCalc, interestRate: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="sh-field">
                <label htmlFor="sav-years">{t('Duration (Years)')}</label>
                <input
                  id="sav-years"
                  type="number"
                  value={savingsCalc.years}
                  onChange={(e) => setSavingsCalc({ ...savingsCalc, years: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="sh-meta-box h-full flex flex-col p-5 sm:p-6 min-w-0">
              <h3 className="text-lg font-extrabold text-[var(--plum9)] mb-4">{t('Projected Savings')}</h3>
              <div className="rounded-2xl bg-white border border-[var(--line)] p-4 mb-4">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] mb-1">
                  {t('Maturity Value:')}
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-[var(--safe)] tabular-nums break-words">
                  ₹{futureValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-white/80 border border-[var(--line)] p-3.5 min-w-0">
                  <p className="text-xs font-semibold text-[var(--muted)] mb-1">{t('Total Deposited:')}</p>
                  <p className="text-lg font-extrabold text-[var(--plum9)] tabular-nums break-words">
                    ₹{totalDeposited.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </p>
                </div>
                <div className="rounded-xl bg-white/80 border border-[var(--line)] p-3.5 min-w-0">
                  <p className="text-xs font-semibold text-[var(--muted)] mb-1">{t('Interest Earned:')}</p>
                  <p className="text-lg font-extrabold text-[var(--plum7)] tabular-nums break-words">
                    ₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[var(--muted)] mt-auto pt-3 border-t border-[var(--line)] leading-relaxed">
                {t('Illustrative only. Actual small-savings rates are revised quarterly by the Ministry of Finance.')}
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* EMI Calculator */}
      <Reveal>
        <section>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-4">
            {t('Loan EMI Calculator')}
          </h2>
          <div className="bg-white rounded-[20px] p-5 sm:p-6 md:p-8 border-[1.5px] border-[var(--line)] grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            <div className="flex flex-col justify-center space-y-4 min-w-0">
              <div className="sh-field">
                <label htmlFor="emi-amount">{t('Loan Amount (₹)')}</label>
                <input
                  id="emi-amount"
                  type="number"
                  value={loanCalc.loanAmount}
                  onChange={(e) => setLoanCalc({ ...loanCalc, loanAmount: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="sh-field">
                <label htmlFor="emi-rate">{t('Interest Rate (%)')}</label>
                <input
                  id="emi-rate"
                  type="number"
                  step="0.1"
                  value={loanCalc.interestRate}
                  onChange={(e) => setLoanCalc({ ...loanCalc, interestRate: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="sh-field">
                <label htmlFor="emi-tenure">{t('Tenure (Years)')}</label>
                <input
                  id="emi-tenure"
                  type="number"
                  value={loanCalc.tenureYears}
                  onChange={(e) => setLoanCalc({ ...loanCalc, tenureYears: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="sh-meta-box h-full flex flex-col p-5 sm:p-6 min-w-0">
              <h3 className="text-lg font-extrabold text-[var(--plum9)] mb-4">{t('EMI Breakdown')}</h3>
              <div className="rounded-2xl bg-white border border-[var(--line)] p-4 mb-4">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)] mb-1">
                  {t('Monthly EMI:')}
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-[var(--plum7)] tabular-nums break-words">
                  ₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-white/80 border border-[var(--line)] p-3.5 min-w-0">
                  <p className="text-xs font-semibold text-[var(--muted)] mb-1">{t('Total Interest:')}</p>
                  <p className="text-lg font-extrabold text-[var(--plum9)] tabular-nums break-words">
                    ₹{totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </p>
                </div>
                <div className="rounded-xl bg-white/80 border border-[var(--line)] p-3.5 min-w-0">
                  <p className="text-xs font-semibold text-[var(--muted)] mb-1">{t('Total Payable:')}</p>
                  <p className="text-lg font-extrabold text-[var(--plum9)] tabular-nums break-words">
                    ₹{totalPayable.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[var(--muted)] mt-auto pt-3 border-t border-[var(--line)] leading-relaxed">
                {t('A loan is repayable debt, not a grant. Borrow the smallest amount needed and ask about the 0.50% female concession, CSIS and PM-Vidyalaxmi support in writing.')}
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
