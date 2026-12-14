import { Link } from 'react-router-dom';

const topics = [
  { title: 'Menstrual Health', text: 'Awareness, counselling and sanitary-product access via ASHA, ANM, school health teams and Anganwadi centres. Visit your nearest health sub-centre or school health team.' },
  { title: 'Nutrition & Anaemia Prevention', text: 'POSHAN 2.0 and Saksham Anganwadi provide supplementary nutrition, growth monitoring, adolescent girls\' nutrition, anaemia screening and IFA supplementation at the nearest Anganwadi Centre.' },
  { title: 'Maternal Health — PMMVY', text: '₹5,000 for the first living child (₹3,000 + ₹2,000) and ₹6,000 for a second child if a girl (born on/after 1 Apr 2022) for eligible categories. Apply early — time limits after birth apply. Portal: pmmvy.wcd.gov.in, helpline 14408 / 1515 (confirm on portal).' },
  { title: 'Janani Suraksha Yojana', text: 'Cash support for institutional delivery for eligible women through ASHA / nearest health facility.' },
  { title: 'Mental Wellbeing', text: 'One Stop Centres (Mission Shakti) provide medical, police, legal, shelter and counselling support. Women Helpline: 181. In an emergency, dial 112.' },
  { title: 'Preventive Healthcare Cover', text: 'Ayushman Bharat PM-JAY provides health cover up to ₹5 lakh per family per year for eligible families. Check eligibility at pmjay.gov.in.' },
];

export default function Health() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Health & Wellness</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">Accessible, verified information on menstrual health, nutrition, maternal health, preventive care and mental wellbeing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {topics.map((t) => (
          <div key={t.title} className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
            <h3 className="text-lg font-bold text-[#673AB7] mb-2">{t.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>

      <section className="bg-red-50 border border-red-200 rounded-3xl p-8 text-center">
        <h2 className="text-2xl font-bold text-red-700 mb-3">Need Support Right Now?</h2>
        <p className="text-gray-700 mb-6">Emergency: <strong>112</strong> · Women Helpline (Mission Shakti, One Stop Centres): <strong>181</strong> · Child Helpline: <strong>1098</strong></p>
        <Link to="/rights" className="bg-red-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-700 transition-all">Know Your Rights</Link>
      </section>
    </div>
  );
}