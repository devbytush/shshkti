import { useEffect, useState } from 'react';
import { curatedSchemes } from './schemes';

let catalogPromise;

const textFromList = (value, fallback) =>
  Array.isArray(value) ? value.filter(Boolean).join(' • ') || fallback : value || fallback;

const clipText = (value, maxLength = 220) =>
  value.length > maxLength ? `${value.slice(0, maxLength - 1).trimEnd()}…` : value;

const normalizeName = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const safeExternalUrl = value => /^https?:\/\//i.test(value || '') ? value : '';
const curatedNames = new Set(curatedSchemes.map(scheme => normalizeName(scheme.name)));

function mapScrapedRecord(record) {
  if (!record.id || !record.title) {
    throw new TypeError('Scraped scheme records must include an id and title.');
  }

  const eligibilityDetails = textFromList(record.eligibility, 'Check the official portal for eligibility details.');
  const benefitDetails = textFromList(record.benefits, 'Check the official portal for benefit details.');
  const documents = textFromList(record.documents_required, 'Check the official portal for required documents.');
  const applicationProcess = textFromList(record.application_process, 'Check the official portal for application steps.');
  const status = record.is_discontinued
    ? 'DISCONTINUED'
    : record.status === 'Cycle Closed'
      ? 'CLOSED'
      : 'CHECK';

  return {
    id: `scraped-${record.id}`,
    name: record.short_title || record.title,
    category: record.category || 'Other',
    description: record.summary || 'No summary provided by the source.',
    beneficiaries: `Women-relevant listing · ${record.level || 'Scheme'}`,
    eligibility: clipText(eligibilityDetails),
    eligibilityDetails,
    benefits: clipText(benefitDetails),
    benefitDetails,
    documents,
    applicationProcess,
    officialLink: safeExternalUrl(record.official_url),
    lastVerified: '',
    deadline: record.deadline || 'Check official portal',
    status,
    statusLabel: `${record.status || 'Check Official Portal'} · verify on official portal`,
    type: record.type || 'Scheme',
    state: record.state || 'All India',
    provider: record.ministry_or_provider || '',
    applicationMode: record.application_mode || '',
    sourceNames: Array.isArray(record.sources) ? record.sources : [],
    sourceUrls: Array.isArray(record.source_urls) ? record.source_urls.map(safeExternalUrl).filter(Boolean) : [],
    isScraped: true,
  };
}

export function loadSchemeCatalog() {
  if (!catalogPromise) {
    catalogPromise = fetch(`${import.meta.env.BASE_URL}scrapedSchemes.json`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Failed to load scraped scheme data (${response.status}).`);
        }
        return response.json();
      })
      .then(records => {
        if (!Array.isArray(records)) {
          throw new TypeError('The scraped scheme data must be a JSON array.');
        }

        const scrapedSchemes = records
          .filter(record => ['Women & Girls Only', 'Open to All (Includes Women)'].includes(record.target_gender))
          .filter(record => !curatedNames.has(normalizeName(record.short_title || record.title)))
          .map(mapScrapedRecord);

        return [...curatedSchemes, ...scrapedSchemes];
      })
      .catch(error => {
        catalogPromise = undefined;
        throw error;
      });
  }

  return catalogPromise;
}

export function useSchemeCatalog(enabled = true) {
  const [schemes, setSchemes] = useState(curatedSchemes);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError(null);

    loadSchemeCatalog()
      .then(catalog => {
        if (active) setSchemes(catalog);
      })
      .catch(loadError => {
        if (active) setError(loadError);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [enabled]);

  return { schemes, loading, error };
}
