import Footer from '@/components/Footer';
import Header from '@/components/Header';
import LibraryDataTable from '@/components/datatable/data-table';

export default async function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 p-5">
        <LibraryDataTable />
      </main>
      <Footer />
    </>
  );
}
