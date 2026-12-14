import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Finance() {
  const [monthlyBudget, setMonthlyBudget] = useState({
    income: 30000,
    rent: 8000,
    food: 10000,
    transport: 3000,
    utilities: 2000,
    others: 3000,
    savingsGoal: 5000
  });

  const [savingsCalc, setSavingsCalc] = useState({
    monthlyDeposit: 5000,
    interestRate: 8.2,
    years: 10
  });

  const [loanCalc, setLoanCalc] = useState({
    loanAmount: 1000000,
    interestRate: 10.5,
    tenureYears: 15
  });

  // Budget calculations
  const totalExpenses = monthlyBudget.rent + monthlyBudget.food + monthlyBudget.transport + monthlyBudget.utilities + monthlyBudget.others;
  const remaining = monthlyBudget.income - totalExpenses;
  const savingsRate = monthlyBudget.income > 0 ? ((remaining / monthlyBudget.income) * 100).toFixed(1) : 0;

  // Savings calculations (future value)
  const monthlyRate = savingsCalc.interestRate / 100 / 12;
  const n = savingsCalc.years * 12;
  const futureValue = savingsCalc.monthlyDeposit * (((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate) * (1 + monthlyRate));
  const totalDeposited = savingsCalc.monthlyDeposit * n;
  const interestEarned = futureValue - totalDeposited;

  // EMI calculations
  const loanMonthlyRate = loanCalc.interestRate / 100 / 12;
  const loanMonths = loanCalc.tenureYears * 12;
  const emi = (loanCalc.loanAmount * loanMonthlyRate * Math.pow(1 + loanMonthlyRate, loanMonths)) / (Math.pow(1 + loanMonthlyRate, loanMonths) - 1);
  const totalPayable = emi * loanMonths;
  const totalInterest = totalPayable - loanCalc.loanAmount;

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Financial Independence</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">Banking basics, savings, budgeting, and safe borrowing. Use the interactive calculators to plan your money.</p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
          <h3 className="text-xl font-bold text-[#673AB7] mb-3">Banking Basics</h3>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li>• Open an account in your own name with Aadhaar and PAN.</li>
            <li>• Keep your passbook, UPI PIN and OTP private — never share them.</li>
            <li>• Sukanya Samriddhi (8.2% Oct-Dec 2026) for girls under 10 is a savings scheme, not a grant.</li>
            <li>• SCSS deposit for age 60+ currently 8.2% (Oct-Dec 2026).</li>
          </ul>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
          <h3 className="text-xl font-bold text-[#673AB7] mb-3">Education Loan Maths</h3>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li>• 0.50% female concession on ₹10 lakh saves about ₹5,000/year.</li>
            <li>• PM-Vidyalaxmi 3% subvention (moratorium) saves about ₹30,000/year per ₹10 lakh.</li>
            <li>• CSIS (income up to ₹4.5 lakh) can cover full moratorium interest.</li>
            <li>• Ask the bank all 12 loan questions before signing.</li>
          </ul>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
          <h3 className="text-xl font-bold text-[#673AB7] mb-3">Digital Payment Safety</h3>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li>• Verify the receiver name before sending money on UPI.</li>
            <li>• Never scan a QR code to "receive" money — you will be charged.</li>
            <li>• Report fraud immediately on helpline 1930.</li>
            <li>• No genuine scholarship asks for a processing fee.</li>
          </ul>
        </div>
      </section>

      {/* Budget Calculator */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-6">Monthly Budget Calculator</h2>
        <div className="bg-[#F8F9FA] rounded-3xl p-6 border border-purple-100 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {[
              { key: 'income', label: 'Monthly Income (₹)' },
              { key: 'rent', label: 'Rent (₹)' },
              { key: 'food', label: 'Food & Groceries (₹)' },
              { key: 'transport', label: 'Transport (₹)' },
              { key: 'utilities', label: 'Utilities & Bills (₹)' },
              { key: 'others', label: 'Other Expenses (₹)' },
              { key: 'savingsGoal', label: 'Monthly Savings Goal (₹)' }
            ].map((field) => (
              <div key={field.key} className="flex items-center gap-4">
                <label className="w-48 font-semibold text-gray-700">{field.label}</label>
                <input
                  type="number"
                  value={monthlyBudget[field.key]}
                  onChange={(e) => setMonthlyBudget({ ...monthlyBudget, [field.key]: parseFloat(e.target.value) || 0 })}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm self-start">
            <h3 className="text-lg font-bold text-[#673AB7] mb-4">Your Budget Summary</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Total Expenses:</span> ₹{totalExpenses.toLocaleString('en-IN')}</p>
              <p><span className="font-semibold">Remaining for Savings:</span> <span className={remaining >= monthlyBudget.savingsGoal ? 'text-green-600 font-bold' : 'text-amber-600 font-bold'}>₹{remaining.toLocaleString('en-IN')}</span></p>
              <p><span className="font-semibold">Savings Rate:</span> {savingsRate}%</p>
              <p><span className="font-semibold">Savings Goal:</span> ₹{monthlyBudget.savingsGoal.toLocaleString('en-IN')}</p>
              <p className="text-gray-500 mt-4">{remaining >= monthlyBudget.savingsGoal ? 'Great job! You are on track to meet your savings goal.' : remaining > 0 ? 'Consider reducing expenses to hit your savings goal.' : 'Expenses exceed income. Please review your budget.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Savings Calculator */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-6">Savings Calculator (Sukanya / SCSS style)</h2>
        <div className="bg-[#F8F9FA] rounded-3xl p-6 border border-purple-100 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="w-48 font-semibold text-gray-700">Monthly Deposit (₹)</label>
              <input type="number" value={savingsCalc.monthlyDeposit} onChange={(e) => setSavingsCalc({ ...savingsCalc, monthlyDeposit: parseFloat(e.target.value) || 0 })} className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-48 font-semibold text-gray-700">Interest Rate (% p.a.)</label>
              <input type="number" step="0.1" value={savingsCalc.interestRate} onChange={(e) => setSavingsCalc({ ...savingsCalc, interestRate: parseFloat(e.target.value) || 0 })} className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-48 font-semibold text-gray-700">Duration (Years)</label>
              <input type="number" value={savingsCalc.years} onChange={(e) => setSavingsCalc({ ...savingsCalc, years: parseInt(e.target.value) || 0 })} className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm self-start">
            <h3 className="text-lg font-bold text-[#673AB7] mb-4">Projected Savings</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Total Deposited:</span> ₹{totalDeposited.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              <p><span className="font-semibold">Interest Earned:</span> ₹{interestEarned.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              <p><span className="font-semibold">Maturity Value:</span> <span className="text-green-600 font-bold">₹{futureValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></p>
              <p className="text-gray-500 mt-4">Illustrative only. Actual small-savings rates are revised quarterly by the Ministry of Finance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* EMI Calculator */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-6">Loan EMI Calculator</h2>
        <div className="bg-[#F8F9FA] rounded-3xl p-6 border border-purple-100 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="w-48 font-semibold text-gray-700">Loan Amount (₹)</label>
              <input type="number" value={loanCalc.loanAmount} onChange={(e) => setLoanCalc({ ...loanCalc, loanAmount: parseFloat(e.target.value) || 0 })} className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-48 font-semibold text-gray-700">Interest Rate (%)</label>
              <input type="number" step="0.1" value={loanCalc.interestRate} onChange={(e) => setLoanCalc({ ...loanCalc, interestRate: parseFloat(e.target.value) || 0 })} className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-48 font-semibold text-gray-700">Tenure (Years)</label>
              <input type="number" value={loanCalc.tenureYears} onChange={(e) => setLoanCalc({ ...loanCalc, tenureYears: parseInt(e.target.value) || 0 })} className="flex-1 border border-gray-300 rounded-lg px-3 py-2" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm self-start">
            <h3 className="text-lg font-bold text-[#673AB7] mb-4">EMI Breakdown</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Monthly EMI:</span> <span className="text-[#673AB7] font-bold text-lg">₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></p>
              <p><span className="font-semibold">Total Interest:</span> ₹{totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              <p><span className="font-semibold">Total Payable:</span> ₹{totalPayable.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              <p className="text-gray-500 mt-4">A loan is repayable debt, not a grant. Borrow the smallest amount needed and ask about the 0.50% female concession, CSIS and PM-Vidyalaxmi support in writing.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}