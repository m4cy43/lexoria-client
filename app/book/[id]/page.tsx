import BookPageContent from '@/components/book/BookPageContent';

interface BookPageProps {
  params: Promise<{ id: string }>;
}

const BookPage = async ({ params }: BookPageProps) => {
  const { id } = await params;

  return <BookPageContent id={id} />;
};

export default BookPage;
