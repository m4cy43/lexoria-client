const BookInfoRow = ({
  label,
  value,
  fallback = 'Unknown',
}: {
  label: string;
  value?: string;
  fallback?: string;
}) => (
  <div className="flex flex-wrap items-baseline gap-2">
    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
      {label}:
    </span>
    <span>{value || fallback}</span>
  </div>
);

export default BookInfoRow;
