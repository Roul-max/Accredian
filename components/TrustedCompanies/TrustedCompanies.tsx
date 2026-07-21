'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { TRUSTED_COMPANIES } from '@/lib/data';
import { Container } from '@/components/ui/Container';

export default function TrustedCompanies() {
  return (
    <section id="trusted-companies" className="py-16 bg-white border-b border-gray-100 scroll-mt-28">
      <Container>
        <p className="text-center text-sm font-semibold text-[#525866] uppercase tracking-[0.2em] mb-12">
          Trusted by leading enterprises worldwide
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 hover:opacity-100 transition-opacity duration-700">
          {TRUSTED_COMPANIES.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="relative w-32 h-12 grayscale hover:grayscale-0 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
