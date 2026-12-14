import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSchemeCatalog } from '../data/schemeCatalog';

export default function SchemeDetails() {
  const { id } = useParams();
  const { schemes, loading, error } = useSchemeCatalog();
  const scheme = schemes.find(s => String(s.id) === id);

  if (!scheme) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h2 className="text-4xl font-bold text-[#673AB7] mb-4">{loading ? 'Loading Scheme Details' : 'Scheme Not Found'}</h2>
      {error && <p className="text-red-700 mb-4">Could not load scraped schemes: {error.message}</p>}
      <Link to="/schemes" className="text-purple-600 font-semibold hover:underline">
        ← Back to Schemes
      </Link>
    </div>
  );

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-20">
      <div className="container mx-auto px-4">
        <Link to="/schemes" className="text-purple-600 font-semibold hover:underline mb-6 inline-block">
          ← Back to Schemes
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg p-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex gap-2 mb-3">
                <span className="text-xs font-bold uppercase bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{scheme.category}</span>
                <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${scheme.status === 'VERIFIED' ? 'bg-green-100 text-green-700' : scheme.status === 'CHECK' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{scheme.statusLabel || scheme.status}</span>
                <span className="text-xs font-bold uppercase bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{scheme.type}</span>
              </div>
              <h1 className="text-4xl font-bold text-[#673AB7] mb-2">{scheme.name}</h1>
              <p className="text-lg text-gray-600">{scheme.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Target Beneficiaries</h3>
                <p className="text-gray-600">{scheme.beneficiaries}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Eligibility</h3>
                <p className="text-gray-600 whitespace-pre-line">{scheme.eligibilityDetails || scheme.eligibility}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Benefits</h3>
                <p className="text-gray-600 whitespace-pre-line">{scheme.benefitDetails || scheme.benefits}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Required Documents</h3>
                <p className="text-gray-600">{scheme.documents}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Application Process</h3>
                <p className="text-gray-600">{scheme.applicationProcess}</p>
              </div>
              {scheme.provider && (
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Provider</h3>
                  <p className="text-gray-600">{scheme.provider}</p>
                </div>
              )}
              {scheme.state && (
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">State / Coverage</h3>
                  <p className="text-gray-600">{scheme.state}</p>
                </div>
              )}
              {scheme.applicationMode && (
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Application Mode</h3>
                  <p className="text-gray-600">{scheme.applicationMode}</p>
                </div>
              )}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Deadline</h3>
                <p className="text-gray-600">{scheme.deadline}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col md:flex-row gap-4">
            {scheme.officialLink ? (
              <a
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#673AB7] text-white font-bold py-3 px-8 rounded-lg hover:bg-purple-800 transition-all text-center flex-1"
              >
                Apply on Official Portal
              </a>
            ) : (
              <p className="text-sm text-gray-600 flex-1">No official portal link was found in the scraped listing.</p>
            )}
          </div>

          <div className="mt-8 text-xs text-gray-400">
            {scheme.isScraped ? (
              <>
                <p>Scraped from {scheme.sourceNames.join(', ') || 'public sources'}. Always confirm current eligibility, benefits, and deadlines on the official portal.</p>
                {scheme.sourceUrls.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {scheme.sourceUrls.map(url => (
                      <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#673AB7]">
                        View source
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p>Last verified: {scheme.lastVerified}. Information based on NGO Financial Access Guide 2026–27. Always confirm on official portal before applying.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}