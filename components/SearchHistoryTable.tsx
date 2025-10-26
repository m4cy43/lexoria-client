import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { SearchLog } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface SearchHistoryTableProps {
  data?: SearchLog[];
}

export default function SearchHistoryTable({ data }: SearchHistoryTableProps) {
  return (
    <Table className="border">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Date</TableHead>
          <TableHead>Search query</TableHead>
          <TableHead>Results</TableHead>
          <TableHead>Search type</TableHead>
          <TableHead className="text-right">Execution time (ms)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((log) => (
          <TableRow key={log.id}>
            <TableCell>{formatDate(log.createdAt)}</TableCell>
            <TableCell>{log.queryText}</TableCell>
            <TableCell>{log.resultsCount}</TableCell>
            <TableCell>{log.searchType}</TableCell>
            <TableCell className="text-right">{log.executionTimeMs}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
