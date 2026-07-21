'use client';

import { motion } from 'motion/react';
import { BookOpen, Users, Code, LineChart } from 'lucide-react';
import { FEATURES } from '@/lib/data';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Users,
  Code,
  LineChart,
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white border-b border-gray-100 scroll-mt-28">
      <Container>
        <SectionHeading 
          title="Designed for Enterprise Success" 
          subtitle="Our programs are built from the ground up to address the unique challenges of upskilling large, complex organizations."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                className="p-8 bg-[#FAFAFA] border border-gray-100/80 rounded-[2rem] hover:bg-white hover:shadow-xl hover:shadow-gray-900/5 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-white text-[#11141D] rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:text-blue-600 transition-all duration-300">
                  {Icon && <Icon className="w-6 h-6 stroke-[1.5]" />}
                </div>
                <h3 className="text-xl font-bold text-[#11141D] mb-4">{feature.title}</h3>
                <p className="text-[#525866] leading-relaxed font-light">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
