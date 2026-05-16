"use client";

import { useState, ReactNode } from "react";

interface ReadMoreProps {
  preview: ReactNode;
  children: ReactNode;
  id?: string;
}

export default function ReadMore({ preview, children, id }: ReadMoreProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div id={id}>
      {!expanded ? (
        <div>
          {preview}
          <button
            onClick={() => setExpanded(true)}
            className="text-amber-700 hover:text-amber-900 underline underline-offset-2 text-sm"
          >
            Read more
          </button>
        </div>
      ) : (
        <div>
          {children}
          <button
            onClick={() => setExpanded(false)}
            className="text-amber-700 hover:text-amber-900 underline underline-offset-2 text-sm mt-2"
          >
            Show less
          </button>
        </div>
      )}
    </div>
  );
}