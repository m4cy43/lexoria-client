import Image from 'next/image';
import Link from 'next/link';

type HeaderProps = {
  isProfile?: boolean;
};

const Header = ({ isProfile }: HeaderProps) => {
  return (
    <header className="flex flex-col items-center justify-between gap-y-3.5 bg-(--p2-gray-900) p-4 text-white sm:flex-row sm:gap-y-0">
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
