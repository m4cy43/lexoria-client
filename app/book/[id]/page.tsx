import mockData from '@/utils/library_books_data.json';

interface BookPageProps {
  params: {
    id: string;
  };
}

const BookPage = ({ params }: BookPageProps) => {
  const bookData = mockData.books.find((book) => book.id === params.id);

  return (
    <div className="bg-white rounded-xl min-h-full p-5">
      <h1 className="text-3xl">{bookData?.title}</h1>
      <h2 className="text-2xl">{bookData?.original_title}</h2>
    </div>
  );
};

export default BookPage;
