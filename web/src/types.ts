export type SchemeType = 'Scheme' | 'Scholarship' | 'Fellowship' | 'Financial / Loan'

export type SchemeStatus =
  | 'Open'
  | 'Ongoing'
  | 'Upcoming'
  | 'Cycle Closed'
  | 'Discontinued'
  | 'Check Official Portal'

export type SchemeLevel = 'Central' | 'State' | 'Private / Corporate / NGO'

export type TargetGender = 'Women & Girls Only' | 'Open to All (Includes Women)'

export interface SchemeRecord {
  id: string
  title: string
  short_title?: string | null
  type: SchemeType
  target_gender: TargetGender
  category: string
  subcategories: string[]
  tags: string[]
  level: SchemeLevel
  state: string
  ministry_or_provider: string
  summary: string
  benefits: string[]
  eligibility: string[]
  documents_required: string[]
  application_process: string[]
  application_mode: 'Online' | 'Offline' | 'Online & Offline'
  status: SchemeStatus
  is_discontinued: boolean
  discontinued_reason?: string | null
  replaced_by?: string | null
  deadline?: string | null
  official_url?: string | null
  youtube_tutorial_url: string
  youtube_recent_url: string
  sources: string[]
  source_urls: string[]
}

export interface DatasetReport {
  total_records: number
  discontinued_count: number
  cycle_closed_count: number
  by_status: Record<string, number>
  by_type: Record<string, number>
  by_target_gender: Record<string, number>
  by_level: Record<string, number>
  by_category: Record<string, number>
  by_state: Record<string, number>
  by_source: Record<string, number>
  completeness: Record<string, number>
}
