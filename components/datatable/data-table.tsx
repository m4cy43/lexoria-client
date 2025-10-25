'use client';

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

import FilterDropdown from '@/components/FilterDropdown';
import RagCard from '@/components/RagCard';
import { columns } from '@/components/datatable/columns';
import Spinner from '@/components/ui/Spinner';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  useGetAuthorsFilterQuery,
  useGetBooksQuery,
  useGetCategoriesFilterQuery,
  useGetPublishersFilterQuery,
} from '@/lib/api/bookApi';
import { useFilterDropdown } from '@/lib/hooks/useFilterDropdown';

export default function LibraryDataTable() {
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('text');
  const [page, setPage] = useState(1);
  const limit = 10;

  // <====== FILTER HOOKS ======>
  const authorsFilter = useFilterDropdown(useGetAuthorsFilterQuery);
  const categoriesFilter = useFilterDropdown(useGetCategoriesFilterQuery);
  const publishersFilter = useFilterDropdown(useGetPublishersFilterQuery);

  // <====== MAIN BOOK QUERY ======>
  const { data, isLoading } = useGetBooksQuery({
    page,
    limit,
    search: searchQuery, // only when we change searchQuery
    searchType,
    filter: {
      authors: authorsFilter.ids,
      categories: categoriesFilter.ids,
      publishers: publishersFilter.ids,
    },
  });

  const books = data?.data || [];
  const meta = data?.meta;
  const recommended = data?.recommended || [];

  const table = useReactTable({
    data: books,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    state: {
      pagination: {
        pageIndex: page - 1, // react-table starts with 0
        pageSize: limit,
      },
    },
  });

  if (isLoading) return <Spinner />;

  // console.log('books: ', books);
  // console.log('meta: ', meta);
  // console.log('recs: ', recommended);
  // console.log('searchInput: ', searchInput);
  // console.log('searchQuery: ', searchQuery, 'searchType: ', searchType);

  // console.log('authorsData: ', authorsData);
  // console.log('debouncedAuthorSearch: ', debouncedAuthorSearch);
  // console.log('selectedAuthors', selectedAuthors);

  // console.log('categoryData: ', categoriesData);
  // console.log('debouncedCategorySearch: ', debouncedCategorySearch);
  // console.log('selectedCategories', selectedCategories);

  // console.log('categoryData: ', categoriesData);
  // console.log('debouncedCategorySearch: ', debouncedCategorySearch);
  // console.log('selectedCategories', selectedCategories);

  return (
    <div className="w-full">
      <div className="flex flex-col items-center justify-between gap-2 py-4 sm:flex-row">
        {/* --- Search & Type --- */}
        <div className="flex flex-1 items-center gap-2">
          <Input
            type="text"
            id="search"
            name="search"
            placeholder={
              searchType === 'rag' ? 'Enter your search query...' : 'Search...'
            }
            value={searchInput}
            // onChange={(e) => setSearchQuery(e.target.value)}
            onChange={(e) => setSearchInput(e.target.value)}
            className="max-w-md border-(--p2-gray-700) bg-white"
          />
          <button
            id="search-btn"
            className="w-52 cursor-pointer rounded-md px-4 py-1.5 transition-all sm:w-28"
            // onClick={() => setPage(1)}
            onClick={() => {
              setPage(1);
              setSearchQuery(searchInput.trim());
            }}
          >
            Search
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="cursor-pointer">
                {searchType ? `Type: ${searchType}` : 'Type'} <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {['text', 'vector', 'fuzzy', 'hybrid', 'rag'].map((type) => (
                <DropdownMenuItem
                  key={type}
                  onClick={() => setSearchType(type)}
                  className={
                    searchType === type ? 'bg-gray-100 font-semibold' : ''
                  }
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                  {searchType === type && <span className="ml-2">✔</span>}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* --- Dropdowns --- */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <FilterDropdown
            label="Authors"
            options={authorsFilter.data}
            selected={authorsFilter.selected}
            onChange={(values) => {
              authorsFilter.setSelected(values);
              setPage(1);
            }}
            onReset={() => {
              authorsFilter.setSelected([]);
              setPage(1);
            }}
            onSearchChange={authorsFilter.setSearchInput}
            isLoading={authorsFilter.isLoading}
          />
          <FilterDropdown
            label="Categories"
            options={categoriesFilter.data}
            selected={categoriesFilter.selected}
            onChange={(values) => {
              categoriesFilter.setSelected(values);
              setPage(1);
            }}
            onReset={() => {
              categoriesFilter.setSelected([]);
              setPage(1);
            }}
            onSearchChange={categoriesFilter.setSearchInput}
            isLoading={categoriesFilter.isLoading}
          />
          <FilterDropdown
            label="Publishers"
            options={publishersFilter.data}
            selected={publishersFilter.selected}
            onChange={(values) => {
              publishersFilter.setSelected(values);
              setPage(1);
            }}
            onReset={() => {
              publishersFilter.setSelected([]);
              setPage(1);
            }}
            onSearchChange={publishersFilter.setSearchInput}
            isLoading={publishersFilter.isLoading}
          />
        </div>
      </div>

      {searchType === 'rag' ? (
        <div className="flex flex-col items-center gap-4">
          {recommended.map((b) => (
            <RagCard key={b.id} book={b} />
          ))}
        </div>
      ) : (
        <>
          {/* --- Table --- */}
          <div className="h-full overflow-hidden border bg-white">
            <Table>
              <TableHeader className="table-header">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>

              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* --- Pagination --- */}
          <div className="flex items-center justify-end space-x-2 py-4">
            <div className="text-muted-foreground flex-1 text-sm">
              {meta ? (
                <span className="font-medium">
                  Showing {(meta.currentPage - 1) * meta.itemsPerPage + 1} –{' '}
                  {(meta.currentPage - 1) * meta.itemsPerPage + books.length} of{' '}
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
        </>
      )}
    </div>
  );
}
