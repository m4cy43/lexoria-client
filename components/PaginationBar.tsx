import { Button } from '@/components/ui/button';

interface PaginationProps {
  meta?: {
    currentPage: number;
    itemsPerPage: number;
    totalItems: number;
    hasPrevPage?: boolean;
    hasNextPage?: boolean;
  };
  booksLength: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

export default function PaginationBar({
  meta,
  booksLength,
  setPage,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-end space-x-2 py-4">
      <div className="text-muted-foreground flex-1 text-sm">
        {meta ? (
          <span className="font-medium">
            Showing {(meta.currentPage - 1) * meta.itemsPerPage + 1} –{' '}
            {(meta.currentPage - 1) * meta.itemsPerPage + booksLength} of{' '}
            {meta.totalItems} results
          </span>
        ) : (
          'No data'
        )}
      </div>
      <div className="space-x-2">
        <Button
          variant="outline"
          className="cursor-pointer"
          size="sm"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={!meta?.hasPrevPage}
        >
          Prev
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="cursor-pointer"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!meta?.hasNextPage}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
