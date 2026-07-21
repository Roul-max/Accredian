'use client';

import { motion } from 'motion/react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { PROGRAMS } from '@/lib/data';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-[#FAFAFA] border-b border-gray-100 scroll-mt-28">
      <Container>
        <SectionHeading 
          title="Flagship Enterprise Programs" 
          subtitle="Comprehensive curricula designed to transform your workforce into industry-leading experts."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROGRAMS.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-900/5 transition-all duration-300 group cursor-pointer flex flex-col"
            >
              <div className="flex items-start justify-between mb-8">
                <Badge className="bg-gray-100 text-[#11141D] font-medium border border-gray-200">
                  {program.category}
                </Badge>
                <div className="w-10 h-10 rounded-full bg-[#FAFAFA] border border-gray-100 flex items-center justify-center group-hover:bg-[#11141D] group-hover:text-white transition-colors duration-300">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
              
              <h3 className="text-3xl font-display font-semibold text-[#11141D] mb-6 group-hover:text-blue-600 transition-colors">
                {program.title}
              </h3>
              
              <div className="flex flex-wrap gap-6 mt-auto text-sm text-[#525866] font-medium">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-gray-400" />
                  {program.duration}
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  {program.format}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
