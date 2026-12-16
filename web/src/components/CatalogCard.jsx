import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, ExternalLink, MapPin } from 'lucide-react';
import { getStatusBadgeMeta } from '../data/schemeCatalog';

export default function CatalogCard({
  item,
  bookmarked = false,
  onToggleBookmark,
  showStages = false,
}) {
  const statusMeta = getStatusBadgeMeta(item);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100/80 hover:shadow-md transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap gap-1.5">
            <span className="text-[11px] font-bold uppercase bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full">
              {item.type}
            </span>
            {item.level && (
              <span className="text-[11px] font-semibold bg-[#F3F0FA] text-[#5E35B1] px-2.5 py-1 rounded-full">
                {item.level === 'Private / Corporate / NGO' ? 'Private / CSR' : item.level}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${statusMeta.className}`}>
              {statusMeta.label}
            </span>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(item.id)}
                aria-label={bookmarked ? `Remove ${item.name} from saved` : `Save ${item.name}`}
                title={bookmarked ? 'Saved — click to remove' : 'Save scholarship/scheme'}
                className={`p-1.5 rounded-full transition-colors ${
                  bookmarked
                    ? 'bg-[#FFF3E0] text-[#E65100]'
                    : 'text-gray-400 hover:bg-purple-50 hover:text-[#673AB7]'
                }`}
              >
                <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
            )}
          </div>
        </div>

        <h3 className="text-lg font-bold text-[#673AB7] mb-1.5 leading-snug">{item.name}</h3>

        {(item.state || item.provider) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-2.5">
            {item.state && (
              <span className="inline-flex items-center gap-1 font-medium text-gray-600">
                <MapPin size={12} className="text-[#A45EAF]" />
                {item.state}
              </span>
            )}
            {item.provider && (
              <span className="truncate max-w-[230px]" title={item.provider}>
                {item.provider}
              </span>
            )}
          </div>
        )}

        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{item.description}</p>

        {showStages && Array.isArray(item.educationStages) && item.educationStages.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {item.educationStages.slice(0, 3).map((stage) => (
              <span
                key={stage}
                className="text-[11px] font-medium bg-[#FAF7F2] text-gray-700 border border-purple-100 px-2 py-0.5 rounded-md"
              >
                {stage}
              </span>
            ))}
          </div>
        )}

        <div className="space-y-1.5 text-sm">
          <p className="text-gray-500 line-clamp-2">
            <span className="font-semibold text-gray-800">Eligibility:</span> {item.eligibility}
          </p>
          <p className="text-gray-500 line-clamp-2">
            <span className="font-semibold text-gray-800">Benefit:</span> {item.benefits}
          </p>
          <p className="text-amber-800 font-semibold text-xs pt-0.5">
            Deadline: {item.deadline}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
        <Link
          to={`/scheme/${item.id}`}
          className="text-[#673AB7] text-sm font-bold hover:underline"
        >
          View Details →
        </Link>
        {item.officialLink ? (
          <a
            href={item.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E5A36] hover:underline"
          >
            Official Portal <ExternalLink size={13} />
          </a>
        ) : (
          <span className="text-xs text-gray-400">
            {item.isScraped ? 'Verify portal' : `Verified ${item.lastVerified}`}
          </span>
        )}
      </div>
    </motion.div>
  );
}
