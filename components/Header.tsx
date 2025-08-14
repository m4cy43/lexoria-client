import Image from 'next/image';
import Link from 'next/link';

type HeaderProps = {
  isProfile?: boolean;
};

const Header = ({ isProfile }: HeaderProps) => {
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
            width={131}
            height={40}
          />
        </Link>
      </div>
      <div>
        <nav>
          <ul className="flex flex-row gap-x-10">
            <li className="nav-link">
              <Link href="/manual">Manual</Link>
            </li>

            {isProfile ? (
              <li className="nav-link">
                <Link href="/">Books</Link>
              </li>
            ) : (
              <li className="nav-link">
                <Link href="/profile">Profile</Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
