import { useState } from 'react';
import { cn } from '../../lib/utils';

const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#areas', label: 'Áreas de Atuação' },
  { href: '#iconografia-sacra', label: 'Iconografia Sacra' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-container items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="font-serif text-xl font-bold text-secondary-800">
          ICL
        </a>

        <button
          type="button"
          className="flex items-center p-2 text-secondary-600 lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Abrir menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <ul
          className={cn(
            'absolute left-0 top-full w-full bg-white shadow-md lg:static lg:flex lg:w-auto lg:items-center lg:gap-8 lg:bg-transparent lg:shadow-none',
            isOpen ? 'block' : 'hidden',
          )}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block px-4 py-3 text-neutral-600 transition-colors hover:text-primary-500 lg:px-0 lg:py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
