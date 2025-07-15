'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';

export type Book = {
  // id: string;
  title: string;
  original_title: string | null;
  author: string;
  co_authors: string | null;
  publisher: string;
  year: number;
  place_of_publication: string;
  original_language: string;
  translation_language: string | null;
  genre: string;
  subgenre: string | null;
  thematic_category: string;
  keywords: Array<string> | null;
  target_audience: string;
  pages: number;
  condition: string; // not shown
  description: string | null;
  edition: string;
  availability: string;
  copies: number;
};

export const columns: ColumnDef<Book>[] = [
  {
    accessorKey: 'title',
    header: 'Title',
    cell: ({ row }) => (
      <div className="max-w-[200px]">
        <div className="font-medium">{row.getValue('title')}</div>
        {row.original.original_title !== row.getValue('title') && (
          <div className="text-sm text-muted-foreground">
            {row.original.original_title}
          </div>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'author',
    header: 'Author',
    cell: ({ row }) => (
      <div>
        <div>{row.getValue('author')}</div>
        {row.original.co_authors && (
          <div className="text-sm text-muted-foreground">{row.original.co_authors}</div>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'year',
    header: 'Year',
    cell: ({ row }) => <div>{row.getValue('year')}</div>,
  },
  {
    accessorKey: 'publisher',
    header: 'Publisher',
    cell: ({ row }) => (
      <div>
        <div>{row.getValue('publisher')}</div>
        <div className="text-sm text-muted-foreground">
          {row.original.place_of_publication}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'genre',
    header: 'Genre',
    cell: ({ row }) => (
      <div>
        <Badge variant="outline">{row.getValue('genre')}</Badge>
        <div className="text-sm text-muted-foreground mt-1">{row.original.subgenre}</div>
      </div>
    ),
  },
  {
    accessorKey: 'target_audience',
    header: 'Audience',
    cell: ({ row }) => (
      <Badge variant="secondary">{row.getValue('target_audience')}</Badge>
    ),
  },
  {
    accessorKey: 'pages',
    header: 'Стор.',
    cell: ({ row }) => <div>{row.getValue('pages')}</div>,
  },
  // {
  //   accessorKey: 'availability',
  //   header: 'Availability',
  //   cell: ({ row }) => {
  //     const availability = row.getValue('availability') as string;
  //     const variant =
  //       availability === 'в наявності'
  //         ? 'default'
  //         : availability === 'на руках'
  //         ? 'destructive'
  //         : 'secondary';
  //     return (
  //       <div>
  //         <Badge variant={variant}>{availability}</Badge>
  //         <div className="text-sm text-muted-foreground mt-1">
  //           {row.original.copies} прим.
  //         </div>
  //       </div>
  //     );
  //   },
  // },
];
