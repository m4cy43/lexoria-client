import { Book } from '@/components/datatable/columns';
import LibraryDataTable from '@/components/datatable/data-table';
import mockData from '@/utils/library_books_data.json';

async function getData(): Promise<Book[]> {
  // Fetch data here
  const bookData = mockData.books;

  return bookData;
}

export default async function Home() {
  const data = await getData();

  return (
    <div className="overflow-hidden">
      <LibraryDataTable data={data} />
    </div>
  );
}
