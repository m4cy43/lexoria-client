// change to React.FC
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
    <span className="text-sm font-semibold tracking-wide text-gray-800 uppercase">
      {label}:
    </span>
    <span>{value || fallback}</span>
  </div>
);

export default BookInfoRow;
