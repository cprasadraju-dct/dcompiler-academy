'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const links = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/courses', label: 'Course catalog' },
  { href: '/dashboard/my-courses', label: 'My courses' },
  { href: '/dashboard/profile', label: 'Profile' },
  { href: '/dashboard/contact', label: 'Contact us' },
];

export default function DashboardNav({ userEmail }) {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/dashboard" aria-label="Dashboard home">
          <Logo />
        </Link>
        <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
          {links.map((l) => {
            const active =
              l.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-brand-100 text-brand-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <form action="/auth/logout" method="post" className="ml-2">
            <button type="submit" className="btn-secondary !py-1.5 !px-3">
              Log out
            </button>
          </form>
        </nav>
      </div>
      {userEmail && (
        <div className="mx-auto max-w-7xl px-4 pb-3 text-xs text-gray-500 sm:px-6 lg:px-8">
          Signed in as {userEmail}
        </div>
      )}
    </header>
  );
}
