'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-semibold tracking-tighter text-slate-900">
              LUMINA<span className="text-slate-400 font-light">MEDICAL</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/services" 
              className={`text-sm font-medium transition-colors ${isActive('/services') ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Services
            </Link>
            <Link 
              href="/doctors" 
              className={`text-sm font-medium transition-colors ${isActive('/doctors') ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Our Physicians
            </Link>
            <Link 
              href="/about" 
              className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
            >
              About Practice
            </Link>
          </nav>

          <div className="hidden md:flex items-center">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors"
            >
              Book Consultation
            </Link>
          </div>

          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link href="/services" className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-gray-50">
              Services
            </Link>
            <Link href="/doctors" className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-gray-50">
              Our Physicians
            </Link>
            <Link href="/about" className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-gray-50">
              About Practice
            </Link>
            <Link href="/contact" className="block mt-4 px-3 py-2 text-center text-base font-medium text-white bg-slate-900 hover:bg-slate-800">
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}