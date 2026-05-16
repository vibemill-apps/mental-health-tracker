"use client"

interface PullQuoteProps {
  text: string
  attribution: string
}

export default function PullQuote({ text, attribution }: PullQuoteProps) {
  return (
    <div className="my-10 flex">
      <div className="w-1 bg-amber-700 shrink-0 mr-6" />
      <div>
        <blockquote className="text-2xl leading-snug text-gray-900 font-serif italic">
          &ldquo;{text}&rdquo;
        </blockquote>
        <cite className="text-sm text-gray-500 mt-2 block not-italic">
          &mdash; {attribution}
        </cite>
      </div>
    </div>
  )
}
