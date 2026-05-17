"use client"

import { useState } from "react"

interface SourceModalProps {
  sourceUrl: string
  methodologyNote: string
}

export default function SourceModal({ sourceUrl, methodologyNote }: SourceModalProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen={() => setOpen(true)}
        className="ml-1 text-xs text-amber-700 underline underline-offset-2 hover:text-amber-900 cursor-help"
        aria-label="Show methodology and source"
      >
        [&nbsp;methodology&nbsp;]
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="bg-white max-w-lg mx-4 p-6 rounded-lg shadow-xl border border-gray-200 relative" onClick={(e) => e.stopPropagation()}>
            <button className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-xl leading-none" onClick={() => setOpen(false)}>
              &times;
            </button>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Methodology &amp; Source</h3>
            <p className="text-sm text-gray-700 mb-4">{methodologyNote}</p>
            <p className="text-sm text-gray-700">
              Source:{" "}
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="text-amber-700 underline underline-offset-2">
                NPR original report
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  )
}
