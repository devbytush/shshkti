import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories, ageGroups, educationLevels, states } from '../data/schemes';
import { useSchemeCatalog } from '../data/schemeCatalog';

export default function Schemes() {
  const { schemes, loading, error } = useSchemeCatalog();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('');
  const [selectedEducationLevel, setSelectedEducationLevel] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;

  const filteredSchemes = schemes.filter(scheme => {
    const searchText = `${scheme.name} ${scheme.description} ${scheme.eligibility} ${scheme.benefits}`.toLowerCase();
    const matchesSearch = searchText.includes(searchQuery.toLowerCase());
    if (selectedCategory && scheme.category !== selectedCategory) return false;
    if (selectedState && scheme.state !== selectedState && scheme.state !== 'All India') return false;
    if (selectedAgeGroup && scheme.ageGroup !== selectedAgeGroup) return false;
    if (selectedEducationLevel && scheme.educationLevel !== selectedEducationLevel) return false;
    return matchesSearch;
  });
  const pageCount = Math.ceil(filteredSchemes.length / pageSize);
  const visibleSchemes = filteredSchemes.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const availableStates = [...new Set([...states, ...schemes.map(scheme => scheme.state).filter(Boolean)])];

  if (filteredSchemes.length === 0 && !loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-[#673AB7] mb-4">No Schemes Found</h2>
        <p className="text-gray-600 mb-8">Try adjusting your filters or search terms.</p>
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('');
            setSelectedState('');
            setSelectedAgeGroup('');
            setSelectedEducationLevel('');
            setSearchQuery('');
            setCurrentPage(1);
          }}
          className="bg-[#673AB7] text-white font-bold py-3 px-8 rounded-lg hover:bg-purple-800 transition-all"
        >
          Clear All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-4xl font-bold text-[#673AB7]">Explore Schemes & Scholarships</h2>
          <p className="text-gray-600">
            Browse scholarships and support programs. Check eligibility, deadlines, and application details on the official portal.
          </p>
          {loading && <p className="text-sm text-gray-500 mt-2">Loading the full scheme catalog…</p>}
          {error && <p className="text-sm text-red-700 mt-2">Could not load scraped schemes: {error.message}</p>}
        </div>
      </div>

      <div className="bg-[#F8F9FA] rounded-2xl p-6 shadow-sm mb-12 border border-purple-100">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <input
            type="text"
            placeholder="Search schemes..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <select
            value={selectedCategory}
            onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-800"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={selectedState}
            onChange={(e) => { setSelectedState(e.target.value); setCurrentPage(1); }}
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-800"
          >
            <option value="">All States</option>
            {availableStates.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
          <select
            value={selectedAgeGroup}
            onChange={(e) => { setSelectedAgeGroup(e.target.value); setCurrentPage(1); }}
            className="border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-800"
          >
            <option value="">All Age Groups</option>
            {ageGroups.map(group => (
              <option key={group.value} value={group.value}>{group.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleSchemes.map(scheme => (
          <motion.div
            key={scheme.id}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold uppercase bg-purple-100 text-purple-700 px-2 py-1 rounded">{scheme.type}</span>
              <span className={`text-xs px-2 py-1 rounded ${scheme.status === 'VERIFIED' ? 'bg-green-100 text-green-700' : scheme.status === 'CHECK' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                {scheme.statusLabel || scheme.status}
              </span>
            </div>

            <h3 className="text-lg font-bold text-[#673AB7] mb-2">{scheme.name}</h3>

            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {scheme.description}
            </p>

            <div className="space-y-2 text-sm mt-4">
              <p className="text-gray-500"><span className="font-semibold text-gray-800">Eligibility:</span> {scheme.eligibility}</p>
              <p className="text-gray-500"><span className="font-semibold text-gray-800">Benefit:</span> {scheme.benefits}</p>
              <p className="text-gray-500"><span className="font-semibold text-gray-800">Deadline:</span> {scheme.deadline}</p>
              <p className="text-gray-500"><span className="font-semibold text-gray-800">{scheme.isScraped ? 'Source:' : 'Last Verified:'}</span> {scheme.isScraped ? 'Scraped listing; confirm details on the official portal.' : new Date(scheme.lastVerified).toLocaleDateString()}</p>
            </div>

            <div className="flex justify-between items-center mt-4">
              <span className="text-xs text-gray-400">{scheme.isScraped ? 'Check official portal' : `Verified: ${new Date(scheme.lastVerified).toLocaleDateString()}`}</span>
              <Link
                to={`/scheme/${scheme.id}`}
                className="text-purple-600 text-sm font-semibold hover:underline transition-colors"
              >
                View Details →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-500 text-sm mb-4">
          Showing {filteredSchemes.length} of {schemes.length} schemes
        </p>
        {pageCount > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="rounded-lg bg-[#EDE7F6] px-4 py-2 font-semibold text-[#673AB7] disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">Page {currentPage} of {pageCount}</span>
            <button
              type="button"
              onClick={() => setCurrentPage(page => Math.min(pageCount, page + 1))}
              disabled={currentPage === pageCount}
              className="rounded-lg bg-[#EDE7F6] px-4 py-2 font-semibold text-[#673AB7] disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}