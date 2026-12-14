import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import WomanJourney from '../components/WomanJourney';
import Hero from '../components/Hero';
import { schemes } from '../data/schemes';

export default function Home() {
  const featuredSchemes = schemes.filter(s => s.status === 'VERIFIED').slice(0, 6);

  return (
    <div>
      <Hero />

      <section className="home-intro">
        <div className="home-intro-inner">
          <div className="home-intro-art">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80"
              alt="A woman looking toward the future"
            />
          </div>
          <div className="home-intro-copy">
            <span className="home-eyebrow">ABOUT SHSHKTI</span>
            <h2>Who are we?</h2>
            <p>
              Shshkti brings education, opportunity, and practical support
              together so every woman can shape a brighter future.
            </p>
            <Link to="/about" className="home-text-link">Learn more about us</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Featured Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore opportunities across education, employment, entrepreneurship, financial assistance, healthcare, maternity benefits, and social security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Education', schemes: 45, desc: 'Scholarships, admissions, loans', icon: '📚' },
              { title: 'Employment', schemes: 32, desc: 'Jobs, skill training, placements', icon: '💼' },
              { title: 'Entrepreneurship', schemes: 28, desc: 'Business loans, startups', icon: '🚀' },
              { title: 'Financial Assistance', schemes: 35, desc: 'Savings, pensions, loans', icon: '💰' },
              { title: 'Healthcare', schemes: 25, desc: 'Maternity, nutrition, prevention', icon: '🏥' },
              { title: 'Maternity Benefits', schemes: 18, desc: 'PMMVY, JSY, childcare', icon: '🤱' },
              { title: 'Social Security', schemes: 20, desc: 'Pensions, insurance, safety', icon: '🛡️' },
              { title: 'Know Your Rights', schemes: 15, desc: 'Legal aid, protections', icon: '⚖️' }
            ].map((cat) => (
              <motion.div
                key={cat.title}
                whileHover={{ y: -5 }}
                className="category-card bg-white rounded-2xl p-8 text-center border border-purple-100 shadow-sm"
              >
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">{cat.icon}</div>
                <h3 className="text-xl font-bold text-[#673AB7] mb-2">{cat.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{cat.desc}</p>
                <Link
                  to="/schemes"
                  className="text-purple-600 font-semibold text-sm hover:underline"
                >
                  Browse {cat.title.toLowerCase()} →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WomanJourney />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Featured Government Schemes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Verified schemes from the NGO Financial Access Guide 2026–27.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSchemes.map((scheme) => (
              <motion.div key={scheme.id} whileHover={{ y: -5 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold uppercase bg-purple-100 text-purple-700 px-2 py-1 rounded">{scheme.type}</span>
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded">{scheme.status}</span>
                </div>
                <h3 className="text-lg font-bold text-[#673AB7] mb-2">{scheme.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{scheme.description}</p>
                <div className="space-y-2 text-sm mb-4">
                  <p className="text-gray-500"><span className="font-semibold text-gray-800">Eligibility:</span> {scheme.eligibility}</p>
                  <p className="text-gray-500"><span className="font-semibold text-gray-800">Benefit:</span> {scheme.benefits}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Verified: {scheme.lastVerified}</span>
                  <Link
                    to={`/scheme/${scheme.id}`}
                    className="text-purple-600 text-sm font-semibold hover:underline"
                  >
                    View Details →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/schemes" className="bg-purple-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-purple-700 transition-all duration-300">
              Explore All Schemes
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F9FA]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#673AB7] mb-4">Skills & Entrepreneurship</h2>
              <p className="text-lg text-gray-600 mb-6">
                Turn a degree or a skill into independent income. Skill India training, MUDRA loans, PMEGP subsidy, Stand-Up India, and SHG support.
              </p>
              <Link to="/entrepreneurship" className="bg-[#673AB7] text-white font-bold py-3 px-8 rounded-lg hover:bg-purple-800 transition-all">
                Explore Entrepreneurship →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-sm bg-purple-50 flex items-center justify-center text-center p-2">
                  <img
                    src={`https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`}
                    alt="Entrepreneurship"
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="success-stories" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#673AB7] mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Sample stories illustrating real pathways. Content is illustrative until real testimonials are added.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Meera',
                story: 'First-generation BTech student secured AICTE Pragati scholarship and Kotak Kanya support through NGO guidance.',
                outcome: 'Enrolled; family paid little upfront'
              },
              {
                name: 'Asha',
                story: 'Started a tailoring micro-enterprise with MUDRA Shishu loan and DAY-NRLM SHG support.',
                outcome: 'Earns ₹15,000/month independently'
              },
              {
                name: 'Kavya',
                story: 'PMMVY maternity benefit helped her access institutional delivery support for her first child.',
                outcome: 'Healthy delivery; benefit received on time'
              }
            ].map((story) => (
              <motion.div key={story.name} whileHover={{ y: -5 }} className="bg-[#F8F9FA] rounded-2xl p-6 text-center border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">{story.name[0]}</div>
                <p className="text-gray-600 text-sm mb-4 italic">"{story.story}"</p>
                <p className="text-xs text-purple-600 font-semibold"><strong>Outcome:</strong> {story.outcome}</p>
                <p className="text-[10px] text-gray-400 mt-3 italic">Sample illustrative content</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#673AB7] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Explore Schemes & Scholarships</h2>
          <p className="text-lg mb-8 opacity-90">Browse opportunities and confirm eligibility on the official portal.</p>
          <Link
            to="/schemes"
            className="inline-block bg-[#EDE7F6] text-[#673AB7] font-bold py-4 px-10 rounded-lg text-xl hover:bg-[#D1C4E9] transition-all duration-300 shadow-lg"
          >
            Explore All Schemes
          </Link>
        </div>
      </section>
    </div>
  );
}