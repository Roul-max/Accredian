'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const REASONS = [
  'Industry-vetted curriculum updated quarterly',
  '1-on-1 mentorship from seasoned professionals',
  'Real-world capstone projects relevant to your business',
  'Dedicated customer success manager',
  'Flexible learning formats to suit your team\'s schedule',
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-white border-b border-gray-100 overflow-hidden scroll-mt-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SectionHeading 
              title="Why Accredian Enterprise?" 
              centered={false}
            />
            <p className="text-lg md:text-xl text-[#525866] font-light mb-10 leading-relaxed">
              We don&apos;t just provide courses; we partner with you to build a culture of continuous learning and innovation. Our approach ensures high completion rates and measurable ROI.
            </p>
            
            <ul className="space-y-6 mb-8">
              {REASONS.map((reason, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start group"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-[#11141D] font-medium text-lg pt-0.5">{reason}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-[600px] rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-900/10 border border-gray-100"
          >
            <Image
              src="https://picsum.photos/seed/whyus/800/1000"
              alt="Professionals in a meeting"
              fill
              className="object-cover hover:scale-105 transition-transform duration-1000 ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11141D]/80 via-transparent to-transparent flex items-end p-10">
              <div className="bg-white/95 backdrop-blur-md p-8 rounded-2xl border border-white/50 shadow-2xl max-w-sm transform translate-y-4 hover:translate-y-0 transition-transform duration-500">
                <p className="font-display text-5xl font-semibold text-[#11141D] mb-2">98%</p>
                <p className="text-base font-medium text-[#525866]">Course Completion Rate among Enterprise cohorts.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
