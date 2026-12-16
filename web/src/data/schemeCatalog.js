import { useEffect, useState } from 'react';
import { curatedSchemes } from './schemes';

let catalogPromise;

const CATEGORY_MAP = {
  Education: 'Education & Scholarships',
  'Education & Scholarships': 'Education & Scholarships',
  'Financial Assistance': 'Financial Assistance & Welfare',
  'Financial Assistance & Welfare': 'Financial Assistance & Welfare',
  Healthcare: 'Health, Maternity & Nutrition',
  'Maternity Benefits': 'Health, Maternity & Nutrition',
  'Health, Maternity & Nutrition': 'Health, Maternity & Nutrition',
  Entrepreneurship: 'Entrepreneurship & Employment',
  Employment: 'Entrepreneurship & Employment',
  'Entrepreneurship & Employment': 'Entrepreneurship & Employment',
  'Social Security': 'Social Security & Pension',
  'Social Security & Pension': 'Social Security & Pension',
  'Safety, Legal & Protection': 'Safety, Legal & Protection',
  'Skill Development & Training': 'Skill Development & Training',
  'Housing, Agriculture & Rural': 'Housing, Agriculture & Rural',
};

const AGE_BUCKET_RANGES = [
  ['0-6', 0, 6],
  ['7-12', 7, 12],
  ['13-18', 13, 18],
  ['19-25', 19, 25],
  ['26-40', 26, 40],
  ['41-60', 41, 60],
  ['60+', 60, 120],
];

const textFromList = (value, fallback) =>
  Array.isArray(value) ? value.filter(Boolean).join(' • ') || fallback : value || fallback;

const clipText = (value, maxLength = 220) =>
  value.length > maxLength ? `${value.slice(0, maxLength - 1).trimEnd()}…` : value;

const normalizeName = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const safeExternalUrl = value => /^https?:\/\//i.test(value || '') ? value : '';
const curatedNames = new Set(curatedSchemes.map(scheme => normalizeName(scheme.name)));
const duplicateStubIds = new Set(['pragati-scholarship-for-girls']);

export const normalizeCategory = category => CATEGORY_MAP[category] || category || 'Other';

export const isScholarshipItem = item =>
  Boolean(item && ['Scholarship', 'Fellowship'].includes(item.type));

export const isActiveStatus = item =>
  ['VERIFIED', 'OPEN', 'ONGOING'].includes(item?.status);

export function getStatusBadgeMeta(item) {
  const status = item?.status;
  if (status === 'VERIFIED' || status === 'OPEN') {
    return {
      label: item?.statusLabel || (status === 'VERIFIED' ? 'VERIFIED' : 'Open'),
      className: 'bg-green-100 text-green-700',
    };
  }
  if (status === 'ONGOING') {
    return {
      label: item?.statusLabel || 'Ongoing',
      className: 'bg-emerald-50 text-emerald-700',
    };
  }
  if (status === 'CLOSED') {
    return {
      label: item?.statusLabel || 'Cycle Closed',
      className: 'bg-red-100 text-red-700',
    };
  }
  if (status === 'DISCONTINUED') {
    return {
      label: item?.statusLabel || 'Discontinued',
      className: 'bg-gray-200 text-gray-700',
    };
  }
  return {
    label: item?.statusLabel || 'Check Official Portal',
    className: 'bg-amber-100 text-amber-800',
  };
}

export function inferEducationStages(record) {
  if (Array.isArray(record.educationStages) && record.educationStages.length > 0) {
    return record.educationStages;
  }

  const title = (record.short_title || record.title || record.name || '').toLowerCase();
  const summary = (record.summary || record.description || '').toLowerCase();
  const elig = Array.isArray(record.eligibility)
    ? record.eligibility.join(' ').toLowerCase()
    : (record.eligibility || '').toLowerCase();

  const cleanSummary = summary.replace(
    /passed\s+(their\s+)?(class\s*\d+|10\+?2|higher secondary|secondary|matriculation|intermediate|graduation|bachelor)[^.,;]*/gi,
    ''
  );
  const cleanElig = elig
    .replace(
      /passed\s+(their\s+)?(class\s*\d+|10\+?2|higher secondary|secondary|matriculation|intermediate|graduation|bachelor|master)[^.,;]*/gi,
      ''
    )
    .replace(/[^.,;]*not eligible[^.,;]*/gi, '');
  const primaryText = `${title} ${cleanSummary}`;
  const fullText = `${primaryText} ${cleanElig}`;

  const stages = new Set();

  if (
    /pre-?matric|class(es)?\s*[1-9]\b|class(es)?\s*1[0-2]\b|school student|school girl|high school|secondary school|secondary education|olympiad|\bsof\b|cbse single girl|balika samridhi|retention scholarship|attendance scholarship|class ix|class xi/i.test(
      primaryText
    )
  ) {
    stages.add('School (Class 1–12)');
  }

  if (/post-?matric/i.test(title)) {
    stages.add('School (Class 1–12)');
    stages.add('Diploma / ITI');
    stages.add('Undergraduate');
    stages.add('Postgraduate');
  }

  if (
    /\bdiploma\b|\biti\b|polytechnic|vocational/i.test(primaryText) ||
    /pursuing.*\b(diploma|iti|polytechnic)\b/i.test(cleanElig)
  ) {
    stages.add('Diploma / ITI');
  }

  if (
    /undergraduate|\bug\b|b\.?tech|b\.?e\b|mbbs|bds|b\.?arch|b\.?sc|b\.?com|b\.?a\b|bachelor|graduation|under graduate|first[- ]year.*(professional|degree|engineering|medical)|pursuing.*(engineering|medical|nursing|llb|degree)/i.test(
      primaryText
    ) ||
    /pursuing.*(undergraduate|\bug\b|b\.?tech|b\.?e\b|mbbs|bachelor|graduation|degree)/i.test(cleanElig)
  ) {
    stages.add('Undergraduate');
  }

  if (
    /postgraduate|post-graduate|\bpg\b|master|m\.?tech|m\.?sc|m\.?a\b|m\.?com|mba|mca|llm|post graduate/i.test(
      primaryText
    ) ||
    /pursuing.*(postgraduate|post-graduate|\bpg\b|master|m\.?tech|m\.?sc|mba)/i.test(cleanElig)
  ) {
    stages.add('Postgraduate');
  }

  if (
    record.type === 'Fellowship' ||
    /phd|ph\.?d|doctoral|post-?doctoral|postdoc|research|scientist|\bjrf\b|\bsrf\b|m\.?phil/i.test(
      primaryText
    )
  ) {
    stages.add('PhD / Research');
  }

  if (stages.size === 0 && isScholarshipItem(record)) {
    if (/higher education|college|technical|merit|pratibha|womens? merit/i.test(fullText)) {
      stages.add('Undergraduate');
      stages.add('Postgraduate');
    } else if (/class\s*[1-9]|class\s*1[0-2]|school|balika|girl child/i.test(fullText)) {
      stages.add('School (Class 1–12)');
    } else {
      stages.add('Undergraduate');
    }
  }

  return [...stages];
}

function parseAgeBucketsFromRange(ageGroup) {
  if (!ageGroup) return [];
  if (ageGroup.endsWith('+')) {
    const min = parseInt(ageGroup, 10);
    return Number.isNaN(min)
      ? []
      : AGE_BUCKET_RANGES.filter(([, , bMax]) => bMax >= min).map(([label]) => label);
  }
  const match = ageGroup.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (!match) return [];
  const min = parseInt(match[1], 10);
  const max = parseInt(match[2], 10);
  return AGE_BUCKET_RANGES.filter(([, bMin, bMax]) => bMax >= min && bMin <= max).map(
    ([label]) => label
  );
}

function inferAgeBuckets(record, educationStages) {
  if (Array.isArray(record.ageBuckets) && record.ageBuckets.length > 0) {
    return record.ageBuckets;
  }
  const fromRange = parseAgeBucketsFromRange(record.ageGroup);
  if (fromRange.length > 0) return fromRange;

  const buckets = new Set();
  if (educationStages.includes('School (Class 1–12)')) {
    buckets.add('7-12');
    buckets.add('13-18');
  }
  if (educationStages.includes('Diploma / ITI') || educationStages.includes('Undergraduate')) {
    buckets.add('13-18');
    buckets.add('19-25');
  }
  if (educationStages.includes('Postgraduate')) {
    buckets.add('19-25');
    buckets.add('26-40');
  }
  if (educationStages.includes('PhD / Research')) {
    buckets.add('19-25');
    buckets.add('26-40');
    buckets.add('41-60');
  }

  const cat = normalizeCategory(record.category);
  if (cat === 'Health, Maternity & Nutrition') {
    buckets.add('19-25');
    buckets.add('26-40');
  } else if (cat === 'Entrepreneurship & Employment' || cat === 'Skill Development & Training') {
    buckets.add('19-25');
    buckets.add('26-40');
    buckets.add('41-60');
  } else if (cat === 'Social Security & Pension') {
    buckets.add('26-40');
    buckets.add('41-60');
    buckets.add('60+');
  }

  return [...buckets];
}

function normalizeCuratedScheme(scheme) {
  const educationStages = inferEducationStages(scheme);
  const ageBuckets = inferAgeBuckets(scheme, educationStages);
  const rawStatus =
    scheme.status === 'VERIFIED'
      ? /ongoing/i.test(scheme.deadline || '')
        ? 'Ongoing'
        : 'Open'
      : scheme.status === 'CLOSED'
        ? 'Cycle Closed'
        : 'Check Official Portal';

  return {
    ...scheme,
    canonicalCategory: normalizeCategory(scheme.category),
    level: scheme.level || 'Central',
    targetGender: scheme.targetGender || 'Open to All (Includes Women)',
    rawStatus,
    educationStages,
    ageBuckets,
    isScholarship: isScholarshipItem(scheme),
  };
}

const normalizedCuratedSchemes = curatedSchemes.map(normalizeCuratedScheme);

function mapScrapedRecord(record) {
  if (!record.id || !record.title) {
    throw new TypeError('Scraped scheme records must include an id and title.');
  }

  const eligibilityDetails = textFromList(
    record.eligibility,
    'Check the official portal for eligibility details.'
  );
  const benefitDetails = textFromList(
    record.benefits,
    'Check the official portal for benefit details.'
  );
  const documents = textFromList(
    record.documents_required,
    'Check the official portal for required documents.'
  );
  const applicationProcess = textFromList(
    record.application_process,
    'Check the official portal for application steps.'
  );

  const rawStatus = record.is_discontinued
    ? 'Discontinued'
    : record.status || 'Check Official Portal';

  let status = 'CHECK';
  if (record.is_discontinued || rawStatus === 'Discontinued') {
    status = 'DISCONTINUED';
  } else if (rawStatus === 'Cycle Closed') {
    status = 'CLOSED';
  } else if (rawStatus === 'Open') {
    status = 'OPEN';
  } else if (rawStatus === 'Ongoing') {
    status = 'ONGOING';
  }

  const educationStages = inferEducationStages(record);
  const ageBuckets = inferAgeBuckets(record, educationStages);

  return {
    id: `scraped-${record.id}`,
    name: record.short_title || record.title,
    category: record.category || 'Other',
    canonicalCategory: normalizeCategory(record.category),
    description: record.summary || 'No summary provided by the source.',
    beneficiaries: `${record.target_gender || 'Women-relevant listing'} · ${record.level || 'Scheme'}`,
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
    rawStatus,
    statusLabel: `${rawStatus} · verify on portal`,
    type: record.type || 'Scheme',
    level: record.level || 'Central',
    targetGender: record.target_gender || 'Open to All (Includes Women)',
    state: record.state || 'All India',
    provider: record.ministry_or_provider || '',
    applicationMode: record.application_mode || '',
    educationStages,
    ageBuckets,
    isScholarship: isScholarshipItem(record),
    sourceNames: Array.isArray(record.sources) ? record.sources : [],
    sourceUrls: Array.isArray(record.source_urls)
      ? record.source_urls.map(safeExternalUrl).filter(Boolean)
      : [],
    isScraped: true,
  };
}

export function matchesLifeStageScholarship(item, phaseId) {
  if (!isScholarshipItem(item)) return false;
  const stages = item.educationStages || [];
  switch (phaseId) {
    case 'early-childhood':
      return /balika samridhi|child|early/i.test(item.name);
    case 'school-years':
      return stages.includes('School (Class 1–12)');
    case 'adolescence':
      return (
        stages.includes('School (Class 1–12)') ||
        stages.includes('Diploma / ITI') ||
        /class\s*11|class\s*12|post-?matric|kotak|pragati|single girl/i.test(item.name)
      );
    case 'higher-education':
      return (
        stages.includes('Diploma / ITI') ||
        stages.includes('Undergraduate') ||
        stages.includes('Postgraduate')
      );
    case 'career-independence':
      return (
        stages.includes('Postgraduate') ||
        stages.includes('PhD / Research') ||
        /scientist|post[- ]?doctoral|career|biocare|fellowship/i.test(
          `${item.name} ${item.description}`
        )
      );
    case 'family-health-leadership':
      return (
        stages.includes('PhD / Research') &&
        /women|scientist|back-to-lab|biocare|fellowship|leadership/i.test(
          `${item.name} ${item.description}`
        )
      );
    case 'senior-years':
      return false;
    default:
      return false;
  }
}

const STATUS_PRIORITY = {
  VERIFIED: 0,
  OPEN: 1,
  ONGOING: 2,
  CHECK: 3,
  CLOSED: 4,
  DISCONTINUED: 5,
};

export function sortCatalogItems(items, sortBy = 'status') {
  const list = [...items];
  if (sortBy === 'name') {
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === 'deadline') {
    return list.sort((a, b) => {
      const aDate = Date.parse(a.deadline);
      const bDate = Date.parse(b.deadline);
      if (!Number.isNaN(aDate) && !Number.isNaN(bDate)) return aDate - bDate;
      if (!Number.isNaN(aDate)) return -1;
      if (!Number.isNaN(bDate)) return 1;
      return (STATUS_PRIORITY[a.status] ?? 9) - (STATUS_PRIORITY[b.status] ?? 9);
    });
  }
  return list.sort((a, b) => {
    const diff = (STATUS_PRIORITY[a.status] ?? 9) - (STATUS_PRIORITY[b.status] ?? 9);
    if (diff !== 0) return diff;
    return Number(Boolean(a.isScraped)) - Number(Boolean(b.isScraped));
  });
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
          .filter(record =>
            ['Women & Girls Only', 'Open to All (Includes Women)'].includes(record.target_gender)
          )
          .filter(record => !duplicateStubIds.has(record.id))
          .filter(record => !curatedNames.has(normalizeName(record.short_title || record.title)))
          .map(mapScrapedRecord);

        return [...normalizedCuratedSchemes, ...scrapedSchemes];
      })
      .catch(error => {
        catalogPromise = undefined;
        throw error;
      });
  }

  return catalogPromise;
}

export function useSchemeCatalog(enabled = true) {
  const [schemes, setSchemes] = useState(normalizedCuratedSchemes);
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
