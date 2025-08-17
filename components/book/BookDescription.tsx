'use client';

import { useEffect, useRef, useState } from 'react';

interface BookDescriptionProps {
  description?: string;
  maxHeight?: number;
}

const BookDescription: React.FC<BookDescriptionProps> = ({
  description = '',
  maxHeight = 400,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    if (ref.current) {
      setScroll(ref.current.scrollHeight > maxHeight);
    }
  }, [description, maxHeight]);

  return (
    <div
      ref={ref}
      className={`min-h-[280px] w-full max-w-5xl overflow-x-hidden rounded-sm bg-white p-3 text-[1.1em] shadow-lg ${
        scroll ? 'overflow-y-auto' : ''
      }`}
      style={{ maxHeight: `${maxHeight}px` }}
    >
      {description}
    </div>
  );
};

export default BookDescription;
