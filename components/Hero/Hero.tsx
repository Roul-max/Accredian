'use client';

import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] pt-16 pb-24 lg:pt-32 lg:pb-40 border-b border-gray-100">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white text-gray-800 font-medium text-sm mb-8 border border-gray-200 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-3"></span>
              Enterprise Upskilling Partner
            </div>
            
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#11141D] mb-6 leading-[1.1]">
              Empower Your Workforce with <span className="text-blue-600 italic">Future-Ready</span> Skills
            </h1>
            
            <p className="text-lg sm:text-xl text-[#525866] mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Transform your organization with world-class training in Data Science, Product Management, and AI. Build the capabilities needed to drive innovation and growth.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-[#11141D] hover:bg-[#2A2F3D] text-white rounded-full font-medium text-lg transition-all shadow-xl shadow-gray-900/10 flex items-center justify-center group">
                Get a Proposal
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-[#11141D] rounded-full font-medium text-lg transition-all flex items-center justify-center">
                <PlayCircle className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                See How It Works
              </button>
            </div>
          </motion.div>

          {/* Illustration/Image */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-10"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/50 bg-white aspect-[4/3]">
              <Image 
                src="https://picsum.photos/seed/enterprise/800/600" 
                alt="Team collaborating on enterprise solutions" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
                priority
              />
              
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
              
              {/* Floating UI Elements for visual interest */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/50 hidden md:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">↑</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Productivity</p>
                    <p className="text-2xl font-bold text-gray-900">+45%</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/50 hidden md:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white overflow-hidden relative"><Image src="https://picsum.photos/seed/u1/100/100" fill alt="" referrerPolicy="no-referrer" /></div>
                    <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white overflow-hidden relative"><Image src="https://picsum.photos/seed/u2/100/100" fill alt="" referrerPolicy="no-referrer" /></div>
                    <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-700">+9</div>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">10k+ Certified</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
