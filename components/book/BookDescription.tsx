'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface BookDescriptionProps {
  description?: string;
  maxHeight?: number;
}

export default function BookDescription({
  description = '',
  maxHeight = 310,
}: BookDescriptionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isExpandable, setIsExpandable] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (ref.current) {
      setIsExpandable(ref.current.scrollHeight > maxHeight);
    }
  }, [description, maxHeight]);

  return (
    <div className="relative w-full max-w-5xl">
      <div
        ref={ref}
        className={`overflow-hidden rounded-md bg-white p-3 text-[1.1em] shadow-lg transition-all duration-500 ease-in-out ${
          expanded ? 'max-h-[2000px]' : `max-h-[${maxHeight}px]`
        }`}
        style={{
          maxHeight: expanded ? '2000px' : `${maxHeight}px`,
        }}
      >
        {description || (
          <p className="text-gray-500">No description available.</p>
        )}
      </div>

      {isExpandable && (
        <div className="mt-2 flex justify-center">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-1 rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100"
          >
            {expanded ? (
              <>
                Click to collapse <ChevronUp size={16} />
              </>
            ) : (
              <>
                Click to open <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
