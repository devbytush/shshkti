import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const rights = [
  {
    title: 'Protection against domestic violence',
    law: 'Protection of Women from Domestic Violence Act 2005',
    description: 'You can get protection orders, residence orders, monetary relief, and custody orders. Help is available through 181 and One Stop Centres.',
    helpline: '112, 181'
  },
  {
    title: 'Workplace sexual harassment (POSH)',
    law: 'Sexual Harassment of Women at Workplace Act 2013 (POSH)',
    description: 'Every workplace with 10+ employees must have an Internal Committee. Smaller workplaces use the Local Committee in each district. You can also complain through the SHe-Box portal.',
    helpline: 'SHe-Box, 181'
  },
  {
    title: 'Legal aid',
    law: 'Legal Services Authorities Act',
    description: 'Every woman is entitled to free legal aid through District Legal Services Authorities (DLSA). Call NALSA helpline 15100 for help.',
    helpline: '15100'
  },
  {
    title: 'Maternity benefits',
    law: 'Code on Social Security 2020 (from 21 Nov 2025)',
    description: 'Paid maternity leave up to 26 weeks (up to 8 before delivery) if you worked 80+ days in the last 12 months. Crèche facility is required where 50+ employees work.',
    helpline: 'Labour department'
  },
  {
    title: 'Equal pay and equal opportunity',
    law: 'Code on Wages 2019',
    description: 'Equal pay for equal work is guaranteed. Discrimination in recruitment and wages based on gender is prohibited.',
    helpline: 'Labour helpline 14408 (PMMVY/POSHAN queries also listed)'
  },
  {
    title: 'Right against dowry',
    law: 'Dowry Prohibition Act',
    description: 'Giving, taking or demanding dowry is an offence. You can report it to the police or help desks.',
    helpline: '112, 181'
  },
  {
    title: 'Inheritance rights',
    law: 'Hindu Succession Act (amended 2005)',
    description: 'Daughters have equal coparcenary rights by birth in Hindu Undivided Family property.',
    helpline: '15100 (free legal aid)'
  },
  {
    title: 'Cyber safety',
    law: 'Report online fraud and harassment',
    description: 'Report cyber fraud to 1930 or cybercrime.gov.in. Never share OTPs, PINs or passwords with anyone.',
    helpline: '1930'
  }
];

const helplines = [
  { number: '112', use: 'Emergency (police, fire, ambulance)', note: 'Dial first if in danger now.' },
  { number: '181', use: 'Women Helpline (Mission Shakti)', note: 'Violence, abandonment, shelter, One Stop Centre referral.' },
  { number: '1098', use: 'Child Helpline', note: 'Children in danger, child marriage, child labour.' },
  { number: '15100', use: 'NALSA free legal aid', note: 'Free legal services via DLSA for all women.' },
  { number: '1930', use: 'Cyber crime helpline', note: 'Report online fraud quickly.' },
  { number: '14408 / 1515', purpose: 'PMMVY / POSHAN queries', note: 'Confirm on pmmvy.wcd.gov.in.' }
];

export default function Rights() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Know Your Rights</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">Simple language explanations of key legal protections available to women in India. If you are in danger now, call <strong className="text-red-600">112</strong> or <strong className="text-red-600">181</strong>.</p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-6 text-center">Your Legal Protections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rights.map((right) => (
            <motion.div key={right.title} whileHover={{ y: -5 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <h3 className="text-xl font-bold text-[#673AB7] mb-2">{right.title}</h3>
              <p className="text-xs font-bold uppercase text-purple-600 mb-3">{right.law}</p>
              <p className="text-gray-600 mb-4">{right.description}</p>
              <p className="text-sm text-red-600 font-semibold">Helpline: {right.helpline}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-[#673AB7] mb-6 text-center">Emergency Helplines</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {helplines.map((h) => (
            <div key={h.number} className="bg-red-50 rounded-xl p-4 border border-red-100 flex items-start gap-4">
              <div className="bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm shrink-0">{h.number.split(' ')[0]}</div>
              <div>
                <p className="font-bold text-gray-800">{h.purpose}</p>
                <p className="text-sm text-gray-600">{h.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-purple-50 rounded-3xl p-8 border border-purple-100">
        <h2 className="text-2xl font-bold text-red-700 mb-3">Scam Safety — 7 Rules for Every Family</h2>
        <ol className="space-y-2 text-gray-700 list-decimal ml-6">
          <li>No genuine scholarship charges a fee to apply, to be selected, or to receive money.</li>
          <li>Never share an OTP, PIN, card number or password. NGO staff must never ask for them.</li>
          <li>Use only official portals like scholarships.gov.in and myscheme.gov.in.</li>
          <li>Check the web address carefully (for example .gov.in or buddy4study.com).</li>
          <li>A loan agent who guarantees sanction is a red flag.</li>
          <li>Report fraud to 1930.</li>
          <li>Keep copies of every receipt, application ID and email.</li>
        </ol>
      </section>
    </div>
  );
}