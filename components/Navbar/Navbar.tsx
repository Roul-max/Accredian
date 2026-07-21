'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const sectionHref = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#FAFAFA]/80 backdrop-blur-xl border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tight text-[#11141D]">
              accredian<span className="font-display italic text-gray-500 ml-1">enterprise</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href={sectionHref('#programs')} className="text-sm text-gray-600 hover:text-[#11141D] font-medium transition-colors">
              Programs
            </Link>
            <Link href={sectionHref('#features')} className="text-sm text-gray-600 hover:text-[#11141D] font-medium transition-colors">
              Features
            </Link>
            <Link href={sectionHref('#why-choose-us')} className="text-sm text-gray-600 hover:text-[#11141D] font-medium transition-colors">
              Why Us
            </Link>
            <Link href={sectionHref('#testimonials')} className="text-sm text-gray-600 hover:text-[#11141D] font-medium transition-colors">
              Testimonials
            </Link>
            <Link href={sectionHref('#faq')} className="text-sm text-gray-600 hover:text-[#11141D] font-medium transition-colors">
              FAQ
            </Link>
            
            <div className="flex items-center space-x-6 ml-6 border-l border-gray-200 pl-6">
              <Link href="/login" className="text-sm text-gray-600 font-medium hover:text-[#11141D] transition-colors">
                Login
              </Link>
              <Link href={sectionHref('#proposal')} className="bg-[#11141D] hover:bg-[#2A2F3D] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md shadow-gray-900/10">
                Contact Sales
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-[#11141D] focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 space-y-6">
              <Link href={sectionHref('#programs')} className="block text-lg font-medium text-gray-900 hover:text-blue-600" onClick={() => setIsOpen(false)}>
                Programs
              </Link>
              <Link href={sectionHref('#features')} className="block text-lg font-medium text-gray-900 hover:text-blue-600" onClick={() => setIsOpen(false)}>
                Features
              </Link>
              <Link href={sectionHref('#why-choose-us')} className="block text-lg font-medium text-gray-900 hover:text-blue-600" onClick={() => setIsOpen(false)}>
                Why Us
              </Link>
              <Link href={sectionHref('#testimonials')} className="block text-lg font-medium text-gray-900 hover:text-blue-600" onClick={() => setIsOpen(false)}>
                Testimonials
              </Link>
              <Link href={sectionHref('#faq')} className="block text-lg font-medium text-gray-900 hover:text-blue-600" onClick={() => setIsOpen(false)}>
                FAQ
              </Link>
              <div className="pt-6 border-t border-gray-100 flex flex-col space-y-4">
                <Link href="/login" className="w-full text-center text-gray-900 font-medium border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-colors inline-block" onClick={() => setIsOpen(false)}>Login</Link>
                <Link href={sectionHref('#proposal')} className="w-full text-center bg-[#11141D] text-white font-medium py-3 rounded-xl hover:bg-[#2A2F3D] transition-colors inline-block" onClick={() => setIsOpen(false)}>
                  Contact Sales
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
