import Image from 'next/image';
import Link from 'next/link';

import LogoutButton from '@/components/ui/LogoutButton';

type HeaderProps = {
  isProfile?: boolean;
  isManual?: boolean;
  isBookPage?: boolean;
};

const Header: React.FC<HeaderProps> = ({ isProfile, isManual, isBookPage }) => {
  let links: { href: string; label: string }[] = [];

  if (isManual) {
    links = [
      { href: '/', label: 'Books' },
      { href: '/profile', label: 'Profile' },
    ];
  } else if (isProfile) {
    links = [
      { href: '/', label: 'Books' },
      { href: '/manual', label: 'Manual' },
    ];
  } else if (isBookPage) {
    links = [
      { href: '/', label: 'Books' },
      { href: '/profile', label: 'Profile' },
      { href: '/manual', label: 'Manual' },
    ];
  } else {
    links = [
      { href: '/profile', label: 'Profile' },
      { href: '/manual', label: 'Manual' },
    ];
  }

  return (
    <header className="flex flex-col items-center justify-between gap-y-3.5 bg-(--p2-gray-900) p-4 text-white shadow-xl sm:flex-row sm:gap-y-0">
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
        <nav className="flex flex-row gap-x-9">
          <ul className="flex flex-row gap-x-9">
            {links.map((link) => (
              <li key={link.href} className="nav-link">
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <LogoutButton />
        </nav>
      </div>
    </header>
  );
};

export default Header;
