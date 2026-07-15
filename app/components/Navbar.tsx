'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="sticky top-0 bg-white/95 backdrop-blur-xl z-50 border-b border-gray-100 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-5 flex justify-between items-center gap-3">
        <Link href="/" className="animated-button flex items-center">
          {logoError ? (
            <span className="text-lg sm:text-xl font-light tracking-wide">Kalika Tuition</span>
          ) : (
            <Image
              src="/logos/logo_final.png"
              alt="Kalika After School Preparation"
              width={560}
              height={96}
              className="h-9 w-auto sm:h-12"
              priority
              onError={() => setLogoError(true)}
            />
          )}
        </Link>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 items-center">
          <li>
            <Link href="/" className="nav-link text-gray-700 hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="nav-link text-gray-700 hover:text-black transition-colors">
              About
            </Link>
          </li>
          <li>
            <Link href="/services" className="nav-link text-gray-700 hover:text-black transition-colors">
              Services
            </Link>
          </li>
          <li>
            <Link href="/events" className="nav-link text-gray-700 hover:text-black transition-colors">
              Events
            </Link>
          </li>
          <li>
            <Link 
              href="/#contact" 
              onClick={handleContactClick}
              className="nav-link text-gray-700 hover:text-black transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-11 h-11 items-center justify-center rounded-lg border border-gray-200 bg-white animated-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
        >
          <span className={`w-5 h-0.5 bg-black transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-black transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-black transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100">
          <ul className="flex flex-col py-4">
            <li>
              <Link 
                href="/" 
                className="block px-6 py-3.5 text-base text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/about" 
                className="block px-6 py-3.5 text-base text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                href="/services" 
                className="block px-6 py-3.5 text-base text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
            </li>
            <li>
              <Link 
                href="/events" 
                className="block px-6 py-3.5 text-base text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Events
              </Link>
            </li>
            <li>
              <Link 
                href="/#contact" 
                onClick={(e) => {
                  setIsOpen(false);
                  handleContactClick(e);
                }}
                className="block px-6 py-3.5 text-base text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
