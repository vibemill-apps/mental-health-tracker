"use client"

interface InlineStatProps {
  value: string
  label: string
}

export default function InlineStat({ value, label }: InlineStatProps) {
  return (
    <span className="inline-flex items-baseline mx-1 px-2 py-0.5 bg-amber-50 bg-amber-50 border border-amber-200 rounded-sm text-amber-900 font-semibold text-sm leading-tight align-middle" title={label}>
      <span className="text-base mr-1">{value}</span>
      <span className="text-xs font-normal text-amber-700 text-xs">{label}</span>
    </span>
  )
}
