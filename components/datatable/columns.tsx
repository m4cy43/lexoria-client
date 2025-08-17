'use client';

import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import type { Book } from '@/lib/types';

export const columns: ColumnDef<Book>[] = [
  {
    accessorKey: 'title',
    header: 'Title',
    cell: ({ row }) => (
      <div className="w-[300px] text-balance lg:w-[460px]">
        <Link href={`/book/${row.original.id}`}>
          <div className="font-medium">{row.getValue('title')}</div>
          {row.original.title !== row.getValue('title')}
        </Link>
      </div>
    ),
  },
  {
    accessorFn: (row) => row.authors.map((a) => a.name).join(', '),
    id: 'authors',
    header: 'Author',
  },
  // {
  //   accessorKey: 'authors',
  //   header: 'Author',
  //   cell: ({ row }) => (
  //     <div>
  //       <div>{row.getValue('authors')}</div>
  //       {row.original.authors[0].name}
  //       {/* add other authors */}
  //     </div>
  //   ),
  // },
  {
    accessorKey: 'publishedDate',
    header: 'Year',
    cell: ({ row }) => (
      <div>{new Date(row.getValue('publishedDate')).getFullYear()}</div>
    ),
    // publishedDate // year
  },

  {
    accessorFn: (row) => row.categories.map((c) => c.name).join(', '),
    id: 'categories',
    header: 'Genre',
  },

  // {
  //   accessorKey: 'genre',
  //   header: 'Genre',
  //   cell: ({ row }) => (
  //     <div>
  //       <Badge variant="outline" className="text-[1em]">
  //         {row.getValue('categories')}
  //       </Badge>
  //       <div className="text-muted-foreground mt-1 text-[0.95em]">
  //         {row.original.categories[0].name}
  //         {/* add other categories */}
  //       </div>
  //     </div>
  //   ),
  // },
];
