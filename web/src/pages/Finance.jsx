import { useState } from 'react';
import { Calculator, Landmark, ShieldCheck } from 'lucide-react';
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
    <main id="main" className="wrap py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-[clamp(30px,4.2vw,46px)] font-extrabold text-[var(--plum9)] mb-4">
          {t('Financial Independence')}
        </h1>
        <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl mx-auto">
          {t('Banking basics, savings, and safe borrowing. Use the calculators to understand savings growth and loan costs.')}
        </p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14">
        <div className="sh-card">
          <span className="sh-kind-pill mb-3"><Landmark size={15} aria-hidden="true" /> {t('Banking Basics')}</span>
          <ul className="text-[var(--muted)] space-y-2 text-sm">
            <li>• Open an account in your own name with Aadhaar and PAN.</li>
            <li>• Keep your passbook, UPI PIN and OTP private — never share them.</li>
            <li>• Sukanya Samriddhi (8.2% Oct-Dec 2026) for girls under 10 is a savings scheme, not a grant.</li>
            <li>• SCSS deposit for age 60+ currently 8.2% (Oct-Dec 2026).</li>
          </ul>
        </div>
        <div className="sh-card is-gold-accent">
          <span className="sh-kind-pill mb-3"><Calculator size={15} aria-hidden="true" /> {t('Education Loan Maths')}</span>
          <ul className="text-[var(--muted)] space-y-2 text-sm">
            <li>• 0.50% female concession on ₹10 lakh saves about ₹5,000/year.</li>
            <li>• PM-Vidyalaxmi 3% subvention (moratorium) saves about ₹30,000/year per ₹10 lakh.</li>
            <li>• CSIS (income up to ₹4.5 lakh) can cover full moratorium interest.</li>
            <li>• Ask the bank all 12 loan questions before signing.</li>
          </ul>
        </div>
        <div className="sh-card">
          <span className="sh-kind-pill mb-3"><ShieldCheck size={15} aria-hidden="true" /> {t('Digital Payment Safety')}</span>
          <ul className="text-[var(--muted)] space-y-2 text-sm">
            <li>• Verify the receiver name before sending money on UPI.</li>
            <li>• Never scan a QR code to "receive" money — you will be charged.</li>
            <li>• Report fraud immediately on helpline 1930.</li>
            <li>• No genuine scholarship asks for a processing fee.</li>
          </ul>
        </div>
      </section>

      {/* Savings Calculator */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-5">
          {t('Savings Calculator (Sukanya / SCSS style)')}
        </h2>
        <div className="bg-white rounded-[20px] p-6 md:p-8 border-[1.5px] border-[var(--line)] grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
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
          <div className="sh-meta-box self-start p-6">
            <h3 className="text-lg font-extrabold text-[var(--plum9)] mb-4">{t('Projected Savings')}</h3>
            <div className="space-y-2.5 text-sm">
              <p><span className="font-semibold text-[var(--muted)]">{t('Total Deposited:')}</span> <strong>₹{totalDeposited.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
              <p><span className="font-semibold text-[var(--muted)]">{t('Interest Earned:')}</span> <strong>₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
              <p><span className="font-semibold text-[var(--muted)]">{t('Maturity Value:')}</span> <span className="text-[var(--safe)] font-extrabold text-xl">₹{futureValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></p>
              <p className="text-xs text-[var(--muted)] pt-3 border-t border-[var(--line)]">
                {t('Illustrative only. Actual small-savings rates are revised quarterly by the Ministry of Finance.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EMI Calculator */}
      <section>
        <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--plum9)] mb-5">
          {t('Loan EMI Calculator')}
        </h2>
        <div className="bg-white rounded-[20px] p-6 md:p-8 border-[1.5px] border-[var(--line)] grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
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
          <div className="sh-meta-box self-start p-6">
            <h3 className="text-lg font-extrabold text-[var(--plum9)] mb-4">{t('EMI Breakdown')}</h3>
            <div className="space-y-2.5 text-sm">
              <p><span className="font-semibold text-[var(--muted)]">{t('Monthly EMI:')}</span> <span className="text-[var(--plum7)] font-extrabold text-xl">₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></p>
              <p><span className="font-semibold text-[var(--muted)]">{t('Total Interest:')}</span> <strong>₹{totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
              <p><span className="font-semibold text-[var(--muted)]">{t('Total Payable:')}</span> <strong>₹{totalPayable.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</strong></p>
              <p className="text-xs text-[var(--muted)] pt-3 border-t border-[var(--line)]">
                {t('A loan is repayable debt, not a grant. Borrow the smallest amount needed and ask about the 0.50% female concession, CSIS and PM-Vidyalaxmi support in writing.')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
