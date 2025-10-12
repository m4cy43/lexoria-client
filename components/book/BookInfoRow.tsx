interface BookInfoRowProps {
  label: string;
  value?: string | null;
  fallback?: string;
}

const BookInfoRow: React.FC<BookInfoRowProps> = ({
  label,
  value,
  fallback = 'Unknown',
}) => (
  <div className="flex flex-wrap items-baseline gap-2">
    <span className="text-sm font-semibold tracking-wide text-gray-800 uppercase">
      {label}:
    </span>
    <span>{value || fallback}</span>
  </div>
);

export default BookInfoRow;
