'use client';

import { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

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
  {
    accessorFn: (row) => row.categories.map((c) => c.name).join(', '),
    id: 'categories',
    header: 'Genre',
  },
  {
    accessorFn: (row) => row.publisher?.name,
    id: 'publishers',
    header: 'Publisher',
  },
  {
    accessorKey: 'publishedDate',
    header: 'Year',
    cell: ({ row }) => (
      <div>{new Date(row.getValue('publishedDate')).getFullYear()}</div>
    ),
  },
];
