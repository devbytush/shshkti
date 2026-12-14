import { schemes, rights, helplines } from './schemes.js';

const byId = (id) => schemes.find((s) => s.id === id);

/**
 * Seven life-stage definitions for "Her Journey, Her Growth".
 * Every government scheme, legal protection, helpline, and official link is sourced
 * from Shshkti's existing verified data (schemes.js and portal pages). Any item
 * lacking full verification details in the dataset is marked clearly.
 */
export const lifeStages = [
  {
    id: 'early-childhood',
    number: '01',
    order: 1,
    side: 'left',
    title: 'Early Childhood',
    ageRange: '0–5 years',
    tagline: 'Strong Roots & Early Protection',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf028642c?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Young girl smiling with family support',
    description:
      'The earliest years establish a girl’s legal identity, nutrition, and early savings—creating the foundation for lifelong education and security.',
    focus: [
      'Early childhood development',
      'Nutrition and healthcare',
      'Anganwadi resources',
      'Support for mothers and families'
    ],
    heroSummary:
      'The earliest years establish a girl’s legal identity, nutrition, and long-term educational savings. In the Shshkti Financial Access Guide 2026–27, timely birth registration and early savings lay the groundwork for every benefit that follows.',
    schemeIds: [6, 7, 8],
    additionalPrograms: [
      {
        name: 'Birth Registration',
        category: 'Legal Identity',
        benefit:
          'Foundational identity document required for school admission, Aadhaar, and opening a Sukanya Samriddhi Account.',
        eligibility:
          'All newborn children (exact registration window and fee rules depend on local municipal/panchayat registrar).',
        application: 'Apply through local Municipal Corporation, Gram Panchayat, or hospital registrar.',
        officialLink: null,
        verificationNote:
          'Unverified in Shshkti dataset: specific state portal URLs and late-registration rules are not listed here — verify with your local registrar.',
        verified: false
      },
      {
        name: 'Saksham Anganwadi & POSHAN 2.0',
        category: 'Healthcare & Nutrition',
        benefit:
          'Supplementary nutrition, growth monitoring, and early childhood care at the nearest Anganwadi Centre.',
        eligibility:
          'Children under 6 years, pregnant women, and lactating mothers as per Anganwadi enrolment.',
        application:
          'Enrol at your nearest Anganwadi Centre; helpline 14408 / 1515 (confirm on portal).',
        officialLink: 'https://wcd.gov.in',
        verificationNote:
          'Mentioned in Shshkti Health & Life Stages guides; confirm local centre schedule and eligibility on wcd.gov.in.',
        verified: true
      },
      {
        name: 'Palna Crèches (Anganwadi-cum-Crèche)',
        category: 'Childcare Support',
        benefit:
          'Day care support for children aged 6 months to 6 years so mothers can participate in employment.',
        eligibility:
          'Families with children aged 6 months to 6 years (verify centre availability locally).',
        application:
          'Through Ministry of Women & Child Development / local Anganwadi-cum-Crèche centres.',
        officialLink: 'https://wcd.gov.in',
        verificationNote:
          'Referenced in Shshkti Entrepreneurship guide; exact centre list and fees not documented in dataset — verify on wcd.gov.in.',
        verified: false
      }
    ],
    educationAssistance: [
      'Early childhood care and pre-school readiness at Saksham Anganwadi centres.',
      'RTE Section 12(1)(c) entry-level private school seats begin from age 3+ depending on state/UT lottery rules.'
    ],
    healthcareBenefits: [
      'Saksham Anganwadi & POSHAN 2.0 supplementary nutrition and growth monitoring.',
      'Child health check-ups and immunisation outreach via ASHA, ANM, and Anganwadi teams.'
    ],
    financialSupport: [
      'Sukanya Samriddhi Account (for girl child under 10 years): 8.2% interest rate (Oct–Dec 2026, revised quarterly), deposit ₹250 to ₹1.5 lakh/year, matures at 21 years.'
    ],
    employmentSkills: [],
    employmentNote:
      'Not directly applicable to ages 0–5 years; maternal workforce support is available via Palna Crèches (6 months–6 years).',
    legalRights: [
      {
        title: 'Right to Protection & Safety (Childline 1098)',
        law: 'Child Protection Services',
        description:
          'Immediate support for children in danger, neglect, or abuse via Childline 1098 and Emergency 112.',
        helpline: '1098, 112'
      },
      rights[2]
    ],
    eligibilityAndApplication: [
      'Keep the hospital birth slip, parent/guardian Aadhaar & KYC, and address proof ready.',
      'For Sukanya Samriddhi Account: visit an India Post office or authorised bank with the child’s birth certificate and parent/guardian KYC.',
      'For RTE entry-level admissions (age 3+): track your state education department’s annual lottery window.'
    ],
    officialLinks: [
      { label: 'India Post (Sukanya Samriddhi)', url: 'https://www.indiapost.gov.in' },
      { label: 'Ministry of Women & Child Development', url: 'https://wcd.gov.in' },
      { label: 'Dept. of School Education & Literacy (RTE)', url: 'https://dsel.education.gov.in' }
    ],
    relatedRoutes: [
      { label: 'Explore Schemes', to: '/schemes' },
      { label: 'Health & Wellness', to: '/health' },
      { label: 'Savings Calculator', to: '/finance' }
    ],
    relevantHelplines: [helplines[0], helplines[2], helplines[5]]
  },

  {
    id: 'school-years',
    number: '02',
    order: 2,
    side: 'right',
    title: 'School Years',
    ageRange: '6–14 years',
    tagline: 'Consistent Learning & Retention',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Schoolgirl learning in a classroom',
    description:
      'Supporting continuous school enrolment through free textbooks, uniforms, RTE admissions, residential schooling, and early scholarships.',
    focus: [
      'Education opportunities',
      'Scholarships',
      'School enrolment and retention',
      'Nutrition and health support'
    ],
    heroSummary:
      'Consistent school attendance between ages 6 and 14 protects girls from early drop-out. Shshkti tracks school admission entitlements, free learning supplies, residential KGBV support, and foundational scholarship opportunities.',
    schemeIds: [8, 9, 1, 6, 7, 10],
    additionalPrograms: [
      {
        name: 'Menstrual Hygiene & School Health Awareness',
        category: 'Health & Wellbeing',
        benefit:
          'Awareness, counselling, and sanitary-product access for older schoolgirls via school health teams, ASHA, ANM, and Anganwadi centres.',
        eligibility:
          'School-going and adolescent girls through government/aided school health teams and local sub-centres.',
        application: 'Contact your school health team, nearest health sub-centre, or Anganwadi centre.',
        officialLink: null,
        verificationNote:
          'Documented in Shshkti Health guide; state-specific distribution rules vary — confirm locally.',
        verified: false
      }
    ],
    educationAssistance: [
      'RTE Section 12(1)(c) Admission: government reimburses fees for eligible disadvantaged students in private unaided schools.',
      'Samagra Shiksha & KGBV: free books, uniforms, transport, disability support, and residential schooling for girls.',
      'HDFC Bank Parivartan ECSS Programme: ₹15,000 (Classes 1–6) and higher tiers up to Class 12 for eligible students (55%+ marks, income up to ₹2.5 lakh).',
      'NMMSS (from Class IX / ~age 14): ₹12,000/year merit scholarship — Note: 2026–27 cycle is marked CLOSED in the Shshkti dataset.'
    ],
    healthcareBenefits: [
      'School health teams, ASHA, and ANM menstrual hygiene awareness and counselling.',
      'POSHAN 2.0 / Saksham Anganwadi nutrition and anaemia prevention outreach.'
    ],
    financialSupport: [
      'Sukanya Samriddhi Account remains open for new accounts until age 10 (8.2% interest, Oct–Dec 2026).',
      'HDFC Bank Parivartan ECSS Programme non-repayable scholarship support (Classes 1–12).'
    ],
    employmentSkills: [],
    employmentNote:
      'Ages 6–14 focus on uninterrupted foundational schooling under Right to Education protections rather than employment.',
    legalRights: [
      {
        title: 'Protection Against Child Labour & Child Marriage',
        law: 'Child Helpline 1098',
        description:
          'Report children in danger, child marriage, or child labour immediately to 1098 or 112.',
        helpline: '1098, 112'
      },
      rights[2]
    ],
    eligibilityAndApplication: [
      'Check state education department lottery dates for RTE Section 12(1)(c) admissions.',
      'Contact the school head or block education office for Samagra Shiksha uniforms/books and KGBV residential admissions.',
      'Prepare marksheet, income certificate, and school admission proof for HDFC Parivartan ECSS via parivartanecss.com / Buddy4Study.'
    ],
    officialLinks: [
      { label: 'Dept. of School Education & Literacy', url: 'https://dsel.education.gov.in' },
      { label: 'HDFC Parivartan ECSS', url: 'https://www.parivartanecss.com' },
      { label: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in' },
      { label: 'India Post (Sukanya Samriddhi)', url: 'https://www.indiapost.gov.in' }
    ],
    relatedRoutes: [
      { label: 'Education & Scholarships', to: '/education' },
      { label: 'Health & Wellness', to: '/health' },
      { label: 'All Schemes', to: '/schemes' }
    ],
    relevantHelplines: [helplines[2], helplines[7], helplines[8]]
  },

  {
    id: 'adolescence',
    number: '03',
    order: 3,
    side: 'left',
    title: 'Adolescence',
    ageRange: '15–18 years',
    tagline: 'Confidence, Health & Readiness',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Adolescent students preparing for secondary exams',
    description:
      'The bridge from high school to college—focusing on secondary scholarships, menstrual health, vocational curiosity, and personal safety.',
    focus: [
      'Education scholarships',
      'Menstrual health awareness',
      'Skill development',
      'Career guidance and safety awareness'
    ],
    heroSummary:
      'Adolescence (Classes IX–XII) is the bridge between school and higher education. Keeping girls in school, protecting menstrual and nutritional health, and preparing documents early prevents missed college scholarships.',
    schemeIds: [1, 9, 10, 7],
    additionalPrograms: [
      {
        name: 'CBSE Single Girl Child Scholarship',
        category: 'Education',
        benefit: 'Scholarship support for meritorious single girl children in CBSE schools.',
        eligibility: 'Single girl child criteria as specified by CBSE.',
        application: 'Check official CBSE scholarship portal for active 2026–27 dates and forms.',
        officialLink: null,
        verificationNote:
          'Unverified details: referenced in Shshkti Life Stages list, but full benefit amount, eligibility rules, and CBSE portal URL are not in the verified dataset.',
        verified: false
      },
      {
        name: 'Mission Shakti (181 Women Helpline & One Stop Centres)',
        category: 'Safety & Wellbeing',
        benefit:
          '24×7 helpline and One Stop Centre referral for medical, police, legal, shelter, and counselling support.',
        eligibility: 'All women and adolescent girls facing violence, distress, or abandonment.',
        application: 'Call 181 (or 112 in immediate emergency).',
        officialLink: 'https://wcd.gov.in',
        verificationNote: 'Verified in Shshkti Rights & Health guides.',
        verified: true
      }
    ],
    educationAssistance: [
      'Samagra Shiksha & KGBV support through Class 12 (up to age 18).',
      'HDFC Bank Parivartan ECSS Programme for Classes 1–12 (55%+ marks, income up to ₹2.5 lakh).',
      'National Means-cum-Merit Scholarship (NMMSS) for Classes IX–XII (₹12,000/yr; 2026–27 status: CLOSED — track next cycle on NSP).',
      'Early preparation for Class 12 transition scholarships (Kotak Kanya, AICTE Pragati, Azim Premji, Federal Bank Hormis).'
    ],
    healthcareBenefits: [
      'Saksham Anganwadi & POSHAN 2.0: adolescent girls’ nutrition, anaemia screening, and IFA supplementation at Anganwadi centres.',
      'Menstrual health awareness, counselling, and sanitary-product access via ASHA, ANM, and school health teams.',
      'One Stop Centres (Mission Shakti) counselling and medical support.'
    ],
    financialSupport: [
      'Non-repayable school scholarships (HDFC Parivartan ECSS; NMMSS when cycle opens).',
      'Anti-scam awareness: genuine scholarships never charge an application fee or ask for an OTP.'
    ],
    employmentSkills: [
      'Skill India & NSDC Partners (ITI / vocational pathways for eligible youth): free or subsidised technical training via Skill India Digital.'
    ],
    legalRights: [
      {
        title: 'Childline 1098 & Child Marriage Prevention',
        law: 'Child Protection Services',
        description: 'Immediate support against child marriage, trafficking, or abuse.',
        helpline: '1098, 112'
      },
      rights[7],
      rights[2]
    ],
    eligibilityAndApplication: [
      'Register early on the National Scholarship Portal (NSP OTR) with Aadhaar, bank account in student’s name, income certificate, and marksheets.',
      'Prepare Class 10 and Class 12 documents before college admissions begin.',
      'Never pay a processing fee or share an OTP for any scholarship application.'
    ],
    officialLinks: [
      { label: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in' },
      { label: 'HDFC Parivartan ECSS', url: 'https://www.parivartanecss.com' },
      { label: 'Skill India Digital', url: 'https://www.skillindiadigital.gov.in' },
      { label: 'Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' }
    ],
    relatedRoutes: [
      { label: 'Education & Scholarships', to: '/education' },
      { label: 'Know Your Rights', to: '/rights' },
      { label: 'Health & Wellness', to: '/health' }
    ],
    relevantHelplines: [helplines[1], helplines[2], helplines[4], helplines[8]]
  },

  {
    id: 'higher-education',
    number: '04',
    order: 4,
    side: 'right',
    title: 'Higher Education & Early Adulthood',
    ageRange: '18–25 years',
    tagline: 'The Critical Window',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Young woman pursuing higher education and career readiness',
    description:
      'Unlocking non-repayable college scholarships first, backed by PM-Vidyalaxmi, CSIS interest subsidies, and job-ready skill training.',
    focus: [
      'College scholarships',
      'Education loans',
      'Interest subsidies',
      'Vocational training and career development'
    ],
    heroSummary:
      'Shshkti identifies ages 18–25 as THE critical window: apply for non-repayable scholarships first, then bridge any remaining fee gap with PM-Vidyalaxmi, CSIS interest subsidy, and female-concession bank loans.',
    schemeIds: [3, 5, 4, 1, 2, 11, 12, 19],
    additionalPrograms: [
      {
        name: 'Skill India & NSDC Partners',
        category: 'Skills & Employment',
        benefit:
          'Free/subsidised technical training, apprenticeships, stipends, and placement linkage via ITIs, JSS, and sector skill councils.',
        eligibility: 'Youth and women seeking technical or vocational skilling.',
        application: 'Register on Skill India Digital portal.',
        officialLink: 'https://www.skillindiadigital.gov.in',
        verificationNote: 'Verified in Shshkti Entrepreneurship guide.',
        verified: true
      },
      {
        name: 'Bank Education Loans (0.50% Female Concession)',
        category: 'Education Loan',
        benefit:
          'Concessional interest rates for female students (e.g., SBI 0.50 pp on applicable products; IOB/Axis marked CHECK — confirm in writing).',
        eligibility: 'Merit admission to eligible domestic or overseas courses; varies by bank.',
        application:
          'Apply through the bank branch or PM-Vidyalaxmi portal and obtain concession terms in the sanction letter.',
        officialLink: 'https://www.pmvidyalaxmi.co.in',
        verificationNote:
          'SBI schedule verified 9 Jun 2026; IOB & Axis female concessions marked CHECK in Shshkti Education page.',
        verified: false
      }
    ],
    educationAssistance: [
      'AICTE Pragati Scholarship for Girls: up to ₹50,000/yr for AICTE-approved degree/diploma (income <= ₹8 lakh, closes 31 Dec 2026).',
      'Azim Premji Scholarship: ₹30,000/yr for girls from disadvantaged backgrounds in first UG/diploma (Round 2: 10–31 Jan 2027).',
      'Federal Bank Hormis Memorial Scholarship: up to ₹1 lakh/yr tuition reimbursement in 7 listed states (income <= ₹3 lakh, closes 31 Dec 2026).',
      'HDFC Parivartan ECSS: up to ₹75,000/yr for professional PG (income <= ₹2.5 lakh).',
      'Kotak Kanya Scholarship: ₹1.5 lakh/yr for 1st-yr professional UG (75%+ Class 12, income <= ₹6 lakh — status CHECK, verify live page).'
    ],
    healthcareBenefits: [
      'Menstrual health, nutrition, and anaemia prevention support via local health centres.',
      'PM Matru Vandana Yojana (18+) & Janani Suraksha Yojana (18+) for eligible expectant mothers.',
      'Mental wellbeing and crisis support via One Stop Centres (181).'
    ],
    financialSupport: [
      'PM-Vidyalaxmi Education Loan: collateral-free up to ₹7.5L with 75% govt credit guarantee; 3% interest subvention (income <= ₹8L).',
      'PM-USP CSIS: 100% interest subsidy during moratorium on loans up to ₹10L (income <= ₹4.5L; bank files claim).',
      'Atal Pension Yojana (18–40): start small monthly contributions early for guaranteed pension after 60.'
    ],
    employmentSkills: [
      'Skill India & NSDC apprenticeships, stipends, and placement linkage.',
      'PM Vishwakarma (18+): training, toolkit incentive, and concessional credit for 18 traditional trades.',
      'Sakhi Niwas working-women hostels for safe accommodation during college or first jobs.'
    ],
    legalRights: [rights[1], rights[4], rights[7], rights[2]],
    eligibilityAndApplication: [
      'Follow Shshkti’s 5-stage pipeline: Admission -> Non-debt scholarships first -> Concessional loans -> CSIS/PM-Vidyalaxmi subsidies.',
      'Keep NSP OTR, Aadhaar, income certificate, nativity certificate (if state-specific), and admission letter ready.',
      'Ask all key loan questions in writing before signing any bank loan; verify female concession in the sanction letter.'
    ],
    officialLinks: [
      { label: 'National Scholarship Portal', url: 'https://scholarships.gov.in' },
      { label: 'PM-Vidyalaxmi Portal', url: 'https://www.pmvidyalaxmi.co.in' },
      { label: 'Azim Premji Scholarship', url: 'https://scholarship.azimpremjifoundation.org' },
      { label: 'Federal Bank Scholarships', url: 'https://scholarships.federalbank.co.in' },
      { label: 'Skill India Digital', url: 'https://www.skillindiadigital.gov.in' }
    ],
    relatedRoutes: [
      { label: 'Education & Scholarships', to: '/education' },
      { label: 'EMI & Loan Maths', to: '/finance' }
    ],
    relevantHelplines: [helplines[6], helplines[7], helplines[8], helplines[4]]
  },

  {
    id: 'career-independence',
    number: '05',
    order: 5,
    side: 'left',
    title: 'Career & Financial Independence',
    ageRange: '26–40 years',
    tagline: 'Enterprise, Income & Autonomy',
    image:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Confident woman entrepreneur at work',
    description:
      'Building independent livelihoods through MUDRA & PMEGP enterprise loans, Self-Help Groups, workplace protections, and maternity benefits.',
    focus: [
      'Employment opportunities',
      'Entrepreneurship schemes',
      'Financial literacy',
      'Self-help groups and business support'
    ],
    heroSummary:
      'In the prime working and enterprise years (26–40), women combine skill training, collateral-free business credit, SHG collectives, maternity protections, and pension planning (before the age-40 Atal Pension cutoff).',
    schemeIds: [16, 17, 18, 19, 20, 13, 14, 15],
    additionalPrograms: [
      {
        name: 'Sakhi Niwas & Palna Crèches',
        category: 'Employment Support',
        benefit:
          'Safe working-women hostels and Anganwadi-cum-crèche day care (6 months–6 years) removing barriers to employment.',
        eligibility: 'Working women and mothers with young children (confirm local facility availability).',
        application: 'Through Ministry of Women & Child Development / district WCD offices.',
        officialLink: 'https://wcd.gov.in',
        verificationNote:
          'Referenced in Shshkti Entrepreneurship guide; check local availability on wcd.gov.in.',
        verified: true
      },
      {
        name: 'PMAY-Urban 2.0, Ujjwala Yojana & NFSA Ration Card',
        category: 'Household & Assets',
        benefit:
          'Housing, clean cooking fuel, and subsidised food security supporting assets in the woman’s own name.',
        eligibility: 'Income and household eligibility criteria apply per scheme.',
        application: 'Check official ministry portals or district civil supplies / municipal offices.',
        officialLink: null,
        verificationNote:
          'Unverified details: listed in Shshkti Life Stages guide (ages 25–50), but specific eligibility criteria and official links are not stored in schemes.js — verify on official government portals.',
        verified: false
      }
    ],
    educationAssistance: [
      'Skill India & NSDC upskilling and apprenticeship programs via skillindiadigital.gov.in.',
      'PM-Vidyalaxmi and CSIS remain eligible up to age 35 for merit-based higher/professional studies.'
    ],
    healthcareBenefits: [
      'PM Matru Vandana Yojana (PMMVY): ₹5,000 (1st child) and ₹6,000 (2nd child if girl) for eligible mothers.',
      'Janani Suraksha Yojana: cash assistance for institutional delivery through ASHA / health facilities.',
      'Ayushman Bharat PM-JAY: up to ₹5 lakh/family/year health cover for eligible families (pmjay.gov.in).',
      'Paid maternity leave up to 26 weeks under Code on Social Security 2020 (80+ days worked in prior 12 months).'
    ],
    financialSupport: [
      'PM MUDRA Yojana: collateral-free micro-enterprise loans (Shishu, Kishor, Tarun, Tarun Plus).',
      'PMEGP: credit-linked margin money subsidy (higher subsidy rate for women) + bank loan.',
      'Stand-Up India: greenfield enterprise bank loans for women and SC/ST entrepreneurs (status marked CHECK — confirm with lender).',
      'Atal Pension Yojana: enrol before age 40 for ₹1,000–₹5,000/month guaranteed pension at 60.'
    ],
    employmentSkills: [
      'DAY-NRLM & DAY-NULM Self-Help Groups: collective savings, credit linkage, and livelihood support.',
      'PM Vishwakarma: skill training, toolkit incentive, and market linkage for 18 traditional trades.',
      'Skill India & NSDC placement and technical training.'
    ],
    legalRights: [rights[1], rights[3], rights[4], rights[0], rights[6]],
    eligibilityAndApplication: [
      'Prepare a simple project report, Aadhaar, bank account, and category certificate (if applicable) for PMEGP/MUDRA.',
      'Compare loan EMI burden carefully using Shshkti’s EMI Calculator — a loan is repayable debt, not a grant.',
      'Apply early for PMMVY via Anganwadi/UMANG or pmmvy.wcd.gov.in as post-birth time limits apply.'
    ],
    officialLinks: [
      { label: 'PM MUDRA Yojana', url: 'https://www.mudra.org.in' },
      { label: 'PMEGP Portal (KVIC)', url: 'https://kviconline.gov.in/pmegpportal' },
      { label: 'DAY-NRLM / Aajeevika', url: 'https://aajeevika.gov.in' },
      { label: 'PMMVY Portal', url: 'https://pmmvy.wcd.gov.in' },
      { label: 'Jan Suraksha (Atal Pension)', url: 'https://www.jansuraksha.gov.in' }
    ],
    relatedRoutes: [
      { label: 'Skills & Entrepreneurship', to: '/entrepreneurship' },
      { label: 'Financial Independence', to: '/finance' },
      { label: 'Know Your Rights', to: '/rights' }
    ],
    relevantHelplines: [helplines[1], helplines[3], helplines[5], helplines[4]]
  },

  {
    id: 'family-health-leadership',
    number: '06',
    order: 6,
    side: 'right',
    title: 'Family, Health & Leadership',
    ageRange: '41–60 years',
    tagline: 'Stability, Stewardship & Voice',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Woman looking forward with confidence',
    description:
      'Strengthening family health coverage, scaling women-led enterprises, leading SHG federations, and securing property and legal rights.',
    focus: [
      'Healthcare and preventive care',
      'Financial planning',
      'Professional development',
      'Entrepreneurship and legal rights'
    ],
    heroSummary:
      'Between ages 41 and 60, women strengthen family financial resilience, lead Self-Help Group federations and micro-enterprises, safeguard preventive health, and assert legal rights over property and workplaces.',
    schemeIds: [20, 16, 17, 18, 19],
    additionalPrograms: [
      {
        name: 'Ayushman Bharat PM-JAY',
        category: 'Preventive Healthcare',
        benefit: 'Health cover up to ₹5 lakh per family per year for eligible families.',
        eligibility: 'Eligible families listed under PM-JAY criteria.',
        application: 'Check eligibility and e-card details at pmjay.gov.in.',
        officialLink: 'https://pmjay.gov.in',
        verificationNote: 'Verified in Shshkti Health & Life Stages pages.',
        verified: true
      },
      {
        name: 'Women Leadership & Governance Programs',
        category: 'Leadership',
        benefit:
          'Community leadership opportunities via SHG federations (DAY-NRLM/DAY-NULM) and local outreach.',
        eligibility: 'Varies by state/district SHG federation or civic body.',
        application: 'Connect with local SHG federations via aajeevika.gov.in.',
        officialLink: 'https://aajeevika.gov.in',
        verificationNote:
          'Unverified standalone leadership schemes: Shshkti 2026–27 dataset documents SHG federations (DAY-NRLM/NULM); no separate leadership grant scheme is verified in schemes.js.',
        verified: false
      }
    ],
    educationAssistance: [
      'Continuous vocational and artisan skill upgrades through Skill India Digital and PM Vishwakarma (open 18+).',
      'Financial literacy and digital payment safety guidance for managing household and enterprise accounts.'
    ],
    healthcareBenefits: [
      'Ayushman Bharat PM-JAY up to ₹5 lakh/family/year hospitalisation cover for eligible households.',
      'Mental wellbeing, counselling, legal, and medical assistance via Mission Shakti One Stop Centres (181).'
    ],
    financialSupport: [
      'PM MUDRA Yojana, PMEGP (up to age 60), and PM Vishwakarma concessional credit for women-led businesses.',
      'DAY-NRLM / DAY-NULM collective savings and bank credit linkage.',
      'Prepare retirement savings ahead of age 60 (SCSS begins at 60+).'
    ],
    employmentSkills: [
      'DAY-NRLM & DAY-NULM SHG federation leadership and livelihood management.',
      'PM Vishwakarma artisan training, toolkit incentive, and market linkage.',
      'Enterprise scaling via PMEGP and MUDRA.'
    ],
    legalRights: [rights[6], rights[0], rights[1], rights[4], rights[2]],
    eligibilityAndApplication: [
      'Keep Aadhaar, PAN, bank passbook, and business/SHG records updated in your own name.',
      'For Stand-Up India, confirm current operational status directly with your bank lender.',
      'Use NALSA free legal aid (15100) for property, inheritance, or workplace rights support.'
    ],
    officialLinks: [
      { label: 'Ayushman Bharat PM-JAY', url: 'https://pmjay.gov.in' },
      { label: 'DAY-NRLM / Aajeevika', url: 'https://aajeevika.gov.in' },
      { label: 'PM Vishwakarma', url: 'https://pmvishwakarma.gov.in' },
      { label: 'PMEGP Portal', url: 'https://kviconline.gov.in/pmegpportal' }
    ],
    relatedRoutes: [
      { label: 'Financial Independence', to: '/finance' },
      { label: 'Know Your Rights', to: '/rights' },
      { label: 'Skills & Entrepreneurship', to: '/entrepreneurship' }
    ],
    relevantHelplines: [helplines[1], helplines[3], helplines[4]]
  },

  {
    id: 'senior-years',
    number: '07',
    order: 7,
    side: 'left',
    title: 'Senior Years',
    ageRange: '60+ years',
    tagline: 'Dignity, Care & Security',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a198650a52?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Warm portrait representing wisdom and senior dignity',
    description:
      'Ensuring steady pension income, safe senior savings returns, Ayushman Bharat healthcare coverage, and legal protection against fraud.',
    focus: [
      'Pension schemes',
      'Social security',
      'Healthcare support',
      'Legal assistance and community participation'
    ],
    heroSummary:
      'In the wisdom years (60+), financial dignity rests on steady pension income, safe senior savings instruments like SCSS, Ayushman Bharat healthcare protection, and awareness against digital fraud.',
    schemeIds: [15, 19],
    additionalPrograms: [
      {
        name: 'Senior Citizens Savings Scheme (SCSS)',
        category: 'Financial Support',
        benefit:
          '8.2% interest rate (Oct–Dec 2026) on safe senior deposits at Post Office / authorised banks.',
        eligibility:
          'Senior citizens aged 60+ years (confirm deposit limits and tenure rules at Post Office/bank).',
        application: 'Open an account at India Post or an authorised bank branch with age proof and KYC.',
        officialLink: 'https://www.indiapost.gov.in',
        verificationNote:
          'Interest rate (8.2% Oct–Dec 2026) verified in Shshkti Finance guide; rates are revised quarterly by Ministry of Finance.',
        verified: true
      },
      {
        name: 'IGNOAPS & Widow Pension',
        category: 'Social Security Pension',
        benefit: 'Old-age and widow pension linkage for eligible elderly women.',
        eligibility: 'Age, BPL/income, and state criteria apply.',
        application:
          'Apply through state social welfare department, panchayat/municipal office, or myscheme.gov.in.',
        officialLink: null,
        verificationNote:
          'Unverified details: referenced in Shshkti Life Stages guide, but exact monthly pension amounts, state top-ups, and application links are not detailed in schemes.js — verify locally.',
        verified: false
      },
      {
        name: 'Ayushman Bharat PM-JAY',
        category: 'Healthcare',
        benefit: 'Health cover up to ₹5 lakh per family per year for eligible families.',
        eligibility: 'Eligible families as per PM-JAY portal.',
        application: 'Verify eligibility and obtain Ayushman card at pmjay.gov.in.',
        officialLink: 'https://pmjay.gov.in',
        verificationNote: 'Verified in Shshkti Health guide.',
        verified: true
      }
    ],
    educationAssistance: [
      'Digital safety & anti-fraud literacy: never share OTPs, PINs, or scan QR codes to "receive" money.'
    ],
    healthcareBenefits: [
      'Ayushman Bharat PM-JAY up to ₹5 lakh/family/year health cover for eligible households.',
      'Local health facility and One Stop Centre (181) support for elder care, safety, and medical referrals.'
    ],
    financialSupport: [
      'Senior Citizens Savings Scheme (SCSS): 8.2% interest rate (Oct–Dec 2026) via India Post / authorised banks.',
      'Atal Pension Yojana payouts (₹1,000–₹5,000/month) for women who enrolled between ages 18 and 40.',
      'IGNOAPS & Widow Pension linkage (confirm state-specific pension amounts locally).'
    ],
    employmentSkills: [
      'PM Vishwakarma remains open to eligible artisans aged 18+ with no upper cap stated in Shshkti data.'
    ],
    legalRights: [rights[2], rights[6], rights[0], rights[7]],
    eligibilityAndApplication: [
      'Keep Aadhaar, PAN, bank passbook, age proof, and pension documents safely organised.',
      'For SCSS, visit India Post or an authorised bank; confirm quarterly Ministry of Finance rates.',
      'Never share bank OTPs or PINs over phone calls; report suspected financial fraud immediately to 1930.'
    ],
    officialLinks: [
      { label: 'India Post (SCSS)', url: 'https://www.indiapost.gov.in' },
      { label: 'Ayushman Bharat PM-JAY', url: 'https://pmjay.gov.in' },
      { label: 'Jan Suraksha (APY)', url: 'https://www.jansuraksha.gov.in' },
      { label: 'National Cyber Crime Portal', url: 'https://cybercrime.gov.in' }
    ],
    relatedRoutes: [
      { label: 'Financial Independence', to: '/finance' },
      { label: 'Health & Wellness', to: '/health' },
      { label: 'Know Your Rights', to: '/rights' }
    ],
    relevantHelplines: [helplines[0], helplines[1], helplines[3], helplines[4]]
  }
];

export const getLifeStageById = (stageId) => lifeStages.find((s) => s.id === stageId);

export const getStageSchemes = (stage) =>
  (stage?.schemeIds || []).map((id) => byId(id)).filter(Boolean);
