import Image from 'next/image';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="p-4 flex flex-col sm:flex-row gap-y-3.5 sm:gap-y-0 items-center justify-between bg-(--p2-gray-900) text-white">
      <div>
        <Link
          id="logo-link"
          className="flex w-fit items-center"
          aria-label="logo"
          href="/"
        >
          <Image
            className="h-8 w-auto sm:h-10"
            src="/logo.svg"
            alt="Lexoria Logo"
            width={216}
            height={48}
          />
        </Link>
      </div>
      <div>Some text</div>
    </header>
  );
};

export default Header;
