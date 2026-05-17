"use client"

import { articleData, images } from "../lib/data"
import PullQuote from "../lib/components/PullQuote"
import InlineStat from "../lib/components/InlineStat"
import SourceModal from "../lib/components/SourceModal"
import ReadMore from "../lib/components/ReadMore"

function percentChange(points: number[]): string {
  if (points.length < 2) return "0%"
  const first = points[0]
  const last = points[points.length - 1]
  if (first === 0) return "N/A"
  const change = ((last - first) / first) * 100
  return `${change > 0 ? '+' : ''}${change.toFixed(0)}%`
}

export default function Home() {
  const { data, clinicName, clinicLocation, monthlyScreens, methodology, sourceUrl, byline, date, headline, subhead, readersNote } = articleData

  // Calculate from data
  const depressionChange = percentChange(data.map(d => d.depression))
  const anxietyChange = percentChange(data.map(d => d.anxiety))
  const suicidalChange = percentChange(data.map(d => d.suicidalThoughts))

  // Latest quarter
  const latest = data[data.length - 1]
  // Baseline: first full year Q1
  const baseline = data[0]

  return (
    <main className="max-w-2xl mx-auto px-4 py-12 font-serif text-gray-900 leading-relaxed">
      {/* Headline */}
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-3 leading-tight">
        {headline}
      </h1>

      {/* Subheadline => <h1>{headline}</h1>    

      <h2 className="textlg text-gray-600 mb-4 leading-snug">
        {subhead}
      </h2>

      {/* Byline & date */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 border-b border-gray-200 pb-4">
        <span className="font-semibold text-gray-700">{byline}</span>
  }</span>
        <span>&middot;</span>
        <span>{date}</span>
        <SourceModal sourceUrl={sourceUrl} methodologyNote={methodology.note} />
      </div>

      {/* Hero image placeholder */}
      <div className="mb-8">
        <div className="w-full h-64 bg-gradient-to-r from-slate-300 via-blue-200 to-slate-300 rounded-lg flex items-center justify-center text-gray-500 text-sm" aria-label={images.hero.label}>
          {images.hero.label}
        </div>
        <p className="text-xs text-gray-400 mt-1 italic">{images.hero.caption}</p>
      </div>

      {/* Body prose */}
      <p className="mb-6">
        <strong className="text-gray-800">{clinicName}</strong>, a primary care clinic in {clinicLocation}, has been quietly assembling one of the most granular datasets on the mental health toll of the Trump administration&rsquo;s immigration crackdown. Since early 2024, the clinic has screened{" "}
        <InlineStat value={monthlyScreens.toString()} label="patients/month" />
        for depression, anxiety, and suicidal ideation &mdash; every patient, every visit &mdash; using standardising the same questionnaires used in psychiatric epidemiology.
      </p>

      <p className="mb-6">
        The results, shared exclusively with NPR, trace a starkly illustrate a community under escalating stress. In the first quarter of 2024, <strong>{baseline.depression}%</strong>%</strong> of patients screened positive for moderate-to-severe depression and <strong>{baseline.anxiety}%</strong> for anxiety. By the first quarter of 2026, those figures had climbed to <strong>{latest.depression}%</strong> and <strong>{latest.anxiety}%</strong> &mdash; a <InlineStat value={depressionChange} label="rise in depression" /> and <InlineStat value={anxietyChange} label="rise in anxiety" />, respectively, from baseline. Suicidal thoughts, though rarer, more than tripled from <strong>{baseline.suicidalThoughts}%</strong> to <strong>{latest.suicidalThoughts}%</strong> over the same period.
      </p>

      <PullQuote
        text="You see it in the waiting room. People are jumpy. They don&#8217;t make eye contact. They flinch at the door opening."
        attribution="a senior researcher at Zocalo Health"
      />

      <p className="mb-6">
        The timing corresponds closely with the ramp-up in enforcement actions announced in early 2025. ICE arrests in the Los Angeles area increased sharply after the administration expanded expedited removal authority. Local community organizations reported a surge in calls to crisis hotlines. But the clinical data from {clinicName} offers a rare quantified picture: the proportion of patients reporting suicidal ideation, which had hovered around <strong>{data[1].suicidalThoughts}%</strong> through mid-2024, began rising in the third quarter of 2025 and reached <strong>{latest.suicidalThoughts}%</strong> by early 2026.
      </p>

      <ReadMore preview={<p className="mb-6">The clinic&rsquo;s screening program, led by Dr. Ilan Shapiro (not involved in this analysis), uses the PHQ-9 and GAD-7 instruments&hellip;</p>} id="read-more-data">
        <p className="mb-6">
          The screening program was originally designed to catch diabetes-related depression but has become de facto surveillance of enforcement trauma. Patients who screen positive are offered co-located behavioral health services, but wait times have stretched to six weeks. A spokesperson noted that the clinic has added two part-time therapists since January, but demand continues to outpace supply.
        </p>
        <p className="mb-6">
          Researchers caution that the data cannot be generalized to all immigrant communities, but they underscore a pattern seen in other sanctuary-city clinics. One industry analyst who reviewed the numbers said the trajectory is &ldquo;consistent with population-level stress responses seen after natural disasters, but sustained. That&rdquo;
        </p>
      </ReadMore>

      <p className="mb-6">
        The clinic&rsquo;s findings align with a broader body of evidence. A recent study in &nbsp;<em>JAMA Psychiatry</em> found that children in households where immigration enforcement is frequent report higher rates of anxiety disorders. Pediatricians in California noted increases in stress-related somatic complaints. Zocalo Health&rsquo;s adult-focused data adds another layer: the working-age population that forms the economic support and care for dependents is showing the steepest declines in mental health.
      </p>

      <PullQuote
        text="The numbers are the story. But behind each percentage point is a person who can&#8217;t-sleep, can&#8217;t-eat, can&#8217;t-function human being."
        attribution="an emergency medicine physician in East LA"
      />

      <p className="mb-8">
        The clinic plans to continue the universal screening program through 2027 and is working with academic partners to publish a longitudinal analysis. For now, the raw quarterly figures paint a portrait of a crisis that is measurable, ongoing, and treatable &mdash; if the resources arrive in time.
      </p>

      {/* Support the story */}
      <div className="border-t border-gray-200 pt-6 mt-8 text-xs text-gray-400 flex items-center justify-between">
        <span>{readersNote}</span>
        <button
          onClick={() => alert("This is a demo. In a real app this would share or save the article.")}
          className="text-amber-700 hover:text-amber-900 font-medium"
        >
          Share &rarr;
        </button>
      </div>
    </main>
  )
}
// adjust
