export function getSourceDisplayName(url: string, fallbackSources: string[] = []): string {
  try {
    const host = new URL(url).hostname.toLowerCase()
    if (host.includes('vikaspedia.in')) return 'Vikaspedia (Govt. of India)'
    if (host.includes('buddy4study.com')) return 'Buddy4Study'
    if (host.includes('scholarships.gov.in')) return 'National Scholarship Portal (NSP)'
    if (host.includes('myscheme.gov.in')) return 'myScheme (Govt. of India)'
    if (host.includes('wcdhry.gov.in')) return 'Haryana WCD Portal'
    if (host.includes('wcd.delhi.gov.in')) return 'Delhi WCD Portal'
    if (host.includes('tnsocialwelfare.tn.gov.in')) return 'Tamil Nadu WCD Portal'
    if (host.includes('standupmitra.in')) return 'Stand-Up India Portal'
    if (host.includes('wikipedia.org')) return 'Wikipedia'
    return fallbackSources[0] || host.replace(/^www\./, '')
  } catch {
    return fallbackSources[0] || 'Source Page'
  }
}
