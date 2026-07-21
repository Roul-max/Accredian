'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  const sectionHref = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

  return (
    <footer className="bg-[#FAFAFA] pt-24 pb-12 border-t border-gray-100">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tight text-[#11141D] inline-block mb-6">
              accredian<span className="font-display italic text-gray-500 ml-1">enterprise</span>
            </Link>
            <p className="text-[#525866] font-light leading-relaxed mb-8 text-sm pr-4">
              Empowering organizations globally to build future-ready teams through world-class technology education.
            </p>
            <div className="flex space-x-5 text-gray-400">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-[#11141D] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#11141D] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#11141D] transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#11141D] tracking-wide mb-6">Programs</h4>
            <ul className="space-y-4 text-sm text-[#525866]">
              <li><Link href={sectionHref('#programs')} className="hover:text-[#11141D] transition-colors">Data Science</Link></li>
              <li><Link href={sectionHref('#programs')} className="hover:text-[#11141D] transition-colors">Product Management</Link></li>
              <li><Link href={sectionHref('#programs')} className="hover:text-[#11141D] transition-colors">AI &amp; Machine Learning</Link></li>
              <li><Link href={sectionHref('#programs')} className="hover:text-[#11141D] transition-colors">Software Engineering</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#11141D] tracking-wide mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-[#525866]">
              <li><Link href={sectionHref('#why-choose-us')} className="hover:text-[#11141D] transition-colors">About Us</Link></li>
              <li><Link href="/contact-sales" className="hover:text-[#11141D] transition-colors">Careers</Link></li>
              <li><Link href={sectionHref('#testimonials')} className="hover:text-[#11141D] transition-colors">Blog</Link></li>
              <li><Link href={sectionHref('#proposal')} className="hover:text-[#11141D] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#11141D] tracking-wide mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-[#525866]">
              <li><Link href={sectionHref('#faq')} className="hover:text-[#11141D] transition-colors">Privacy Policy</Link></li>
              <li><Link href={sectionHref('#faq')} className="hover:text-[#11141D] transition-colors">Terms of Service</Link></li>
              <li><Link href={sectionHref('#faq')} className="hover:text-[#11141D] transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} accredian. All rights reserved.</p>
          <p className="mt-4 md:mt-0 font-medium tracking-wide">Designed for Enterprise Excellence.</p>
        </div>
      </Container>
    </footer>
  );
}
