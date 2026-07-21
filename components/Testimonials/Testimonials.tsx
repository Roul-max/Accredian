'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#FAFAFA] border-b border-gray-100 scroll-mt-28">
      <Container>
        <SectionHeading 
          title="What Our Partners Say" 
          subtitle="Hear from leaders who have transformed their organizations with Accredian."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100/80 relative flex flex-col hover:shadow-xl hover:shadow-gray-900/5 transition-shadow duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-100 rotate-180" />
              
              <p className="text-[#525866] mb-10 relative z-10 italic leading-relaxed text-lg font-light flex-grow">
                &quot;{testimonial.content}&quot;
              </p>
              
              <div className="flex items-center pt-6 border-t border-gray-100 mt-auto">
                <div className="relative w-14 h-14 rounded-full overflow-hidden mr-4 border border-gray-200 shadow-sm">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[#11141D]">{testimonial.name}</h4>
                  <p className="text-sm font-medium text-[#525866]">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
