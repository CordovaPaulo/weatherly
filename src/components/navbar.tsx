'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type NavProps = { activePage?: string }

export default function Navbar({ activePage }: NavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const links = [
    { href: "/students", label: "Home" },
    { href: "/students/weather", label: "Weather" },
    { href: "/students/about", label: "About" },
  ];

  const handleNavigation = (href: string) => {
    setIsOpen(false);
    router.replace(href);
  };

  const navClasses = isOpen
    ? "flex flex-col absolute top-full left-0 w-full bg-gray-700 px-4 py-3 gap-2 md:static md:flex md:flex-row md:gap-4 md:w-auto md:bg-transparent"
    : "hidden md:flex gap-4";

  return (
    <header className="sticky top-0 w-full p-0">
      <nav className="m-0 flex items-center justify-between px-4 py-3 bg-gray-700 relative">
        <div className="text-xl font-bold text-white">Weatherly</div>

        <button
          onClick={() => setIsOpen((s) => !s)}
          className="md:hidden p-2 rounded-md text-white hover:bg-gray-600"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
          {isOpen ? (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        <div id="primary-navigation" className={navClasses}>
          <nav className="flex flex-col md:flex-row md:gap-4">
            {links.map((l) => {
              const isActive = activePage === l.href;
              const linkClasses = isActive
                ? "block text-white hover:text-sky-200 px-1 py-1 rounded md:px-0"
                : "block text-gray-400 hover:text-sky-200 px-1 py-1 rounded md:px-0";

              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={linkClasses}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(l.href);
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </nav>
    </header>
  );
}