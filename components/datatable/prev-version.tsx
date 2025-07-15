'use client';

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// export const columns: ColumnDef<Book>[] = [
//   {
//     accessorKey: 'title',
//     header: 'Title',
//   },
//   {
//     accessorKey: 'author',
//     header: 'Author',
//   },
//   {
//     accessorKey: 'co_authors',
//     header: 'Co authors',
//   },
//   {
//     accessorKey: 'publisher',
//     header: 'Publisher',
//   },
//   {
//     accessorKey: 'year',
//     header: 'Year',
//   },
//   {
//     accessorKey: 'place_of_publication',
//     header: 'Place of publication',
//   },
//   {
//     accessorKey: 'original_language',
//     header: 'Original lang.',
//   },
//   {
//     accessorKey: 'translation_language',
//     header: 'Translation lang.',
//   },
//   {
//     accessorKey: 'genre',
//     header: 'Genre',
//   },
//   {
//     accessorKey: 'subgenre',
//     header: 'Subgenre',
//   },
//   {
//     accessorKey: 'thematic_category',
//     header: 'Thematic Category',
//   },
//   {
//     accessorKey: 'keywords',
//     header: 'Keywords',
//   },
//   {
//     accessorKey: 'target_audience',
//     header: 'Target Audience',
//   },
//   {
//     accessorKey: 'pages',
//     header: 'Pages',
//   },
//   {
//     accessorKey: 'condition',
//     header: 'Condition',
//   },
//   {
//     accessorKey: 'description',
//     header: 'Description',
//   },
//   {
//     accessorKey: 'edition',
//     header: 'Edition',
//   },
//   {
//     accessorKey: 'availability',
//     header: 'Availability',
//   },
//   {
//     accessorKey: 'copies',
//     header: 'Copies',
//   },
// ];
