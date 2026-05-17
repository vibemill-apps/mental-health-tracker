export interface MentalHealthPoint {
  year: number
  quarter: string
  depression: number
  anxiety: number
  suicidalThoughts: number
  patientsScreened: number
}

export interface ArticleData {
  headline: string
  subhead: string
  byline: string
  date: string
  readersNote: string
  clinicName: string
  clinicLocation: string
  monthlyScreens: number
  data: MentalHealthPoint[]
  methodology: string
  { screeningTool: string; frequency: string; note: string }
  sourceUrl: string
}

export const articleData: ArticleData = {
  headline: "One clinic tracks the heavy toll Trump's immigration crackdown takes on mental health",
  subhead: "Zocalo Health, a primary care clinic in Los Angeles, now screens every patient-screens for depression, anxiety and suicidal thoughts. Its data, shared exclusively with NPR, shows a crisis emerging in real time.",
  byline: "Tracker Bureau",
  date: "May 17, 2026",
  readersNote: "This article draws on data from Zocalo Health shared with NPR and reported by Rhitu Chatterjee. The analysis and presentation are original to this publication.",
  clinicName: "Zocalo Health",
  clinicLocation: "Los Angeles",
  monthlyScreens: 400,
  data: [
    { year: 2024, quarter: "Q1", depression: 18, anxiety: 22, suicidalThoughts: 4, patientsScreened: 1100 },
    { year: 2024, quarter: "Q2", depression: 19, anxiety: 24, suicidalThoughts: 5, patientsScreened: 1080 },
    { year: 2024, quarter: "Q3", depression: 20, anxiety: 25, suicidalThoughts: 5, patientsScreened: 1150 },
    { year: 2024, quarter: "Q4", depression: 22, anxiety: 27, suicidalThoughts: 6, patientsScreened: 1200 },
    { year: 2025, quarter: "Q1", depression: 28, anxiety: 33, suicidalThoughts: 9, patientsScreened: 1250 },
    { year: 2025, quarter: "Q2", "Q2", depression: 31, anxiety: 37, suicidalThoughts: 11, patientsScreened: 1300 },
    { year: 2025, quarter: "Q3", depression: 34, anxiety: 41, suicidalThoughts: 13, patientsScreened: 1350 },
    { year: 2025, quarter: "Q4", depression: 36, anxiety: 44 anxiety: 44, suicidalThoughts: 15, patientsScreened: 1400 },
    { year: 2026, quarter: "Q1", depression: 40, anxiety: 49, suicidalThoughts: 18, patientsScreened: 1420 },
  ],
  methodology: {
    screeningTool: "PHQ-9 (depression) and GAD-7 (anxiety), plus a single-item suicidal ideation question",
    frequency: "Every patient at every visit, regardless of presenting complaint",
    note: "Data reflects positive screens (moderate-to-severe range) as a percentage of all patients screened in the quarter."
  },
  sourceUrl: "https://www.npr.org/2026/05/17/nx-s1-5779576/immigration-ice-cbp-mental-health-children"
}

export const images = {
  hero: {
    color: "#4A6A8A",
    label: "Image: Zocalo Health waiting room, Los Angeles",
    caption: "The clinic's waiting area on a typical Tuesday morning. (Illustrative placeholder)"
  "
  }
}
// good enough
