'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setStatus('success');
        setMessage('Thank you! Our team will contact you shortly.');
        setFormData({ name: '', email: '', phone: '', company: '' });
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Failed to submit the form. Please check your connection.');
    }
  };

  return (
    <section id="proposal" className="py-32 bg-[#11141D] relative overflow-hidden scroll-mt-28">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-8 leading-[1.1]">
              Ready to elevate your <span className="text-blue-400 italic">enterprise</span>?
            </h2>
            <p className="text-xl text-gray-400 font-light mb-12 max-w-lg leading-relaxed">
              Partner with us to build a future-ready workforce. Request a custom proposal tailored to your organization&apos;s unique operational needs.
            </p>
            <div className="flex items-center space-x-10 text-gray-400 border-t border-white/10 pt-10">
              <div className="flex flex-col">
                <span className="font-display text-4xl font-semibold text-white mb-1">50+</span>
                <span className="text-sm font-medium uppercase tracking-wider text-gray-500">Enterprise Clients</span>
              </div>
              <div className="w-px h-16 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="font-display text-4xl font-semibold text-white mb-1">10k+</span>
                <span className="text-sm font-medium uppercase tracking-wider text-gray-500">Professionals Trained</span>
              </div>
            </div>
          </motion.div>
          
          {/* Lead Capture Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 relative"
          >
            <h3 className="text-2xl font-bold text-[#11141D] mb-8">Request a Proposal</h3>
            
            {status === 'success' ? (
              <div className="bg-green-50 border border-green-100 text-green-800 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-2xl font-bold mb-3">Request Sent</h4>
                <p className="text-green-700 font-medium">{message}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-[#11141D] font-medium border-b border-[#11141D] pb-0.5 hover:text-blue-600 hover:border-blue-600 transition-colors"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {status === 'error' && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl flex items-start text-sm border border-red-100">
                    <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="font-medium">{message}</span>
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#11141D] mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all bg-gray-50/50 hover:bg-gray-50 focus:bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#11141D] mb-2">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all bg-gray-50/50 hover:bg-gray-50 focus:bg-white"
                      placeholder="Acme Corp"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#11141D] mb-2">Work Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all bg-gray-50/50 hover:bg-gray-50 focus:bg-white"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#11141D] mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all bg-gray-50/50 hover:bg-gray-50 focus:bg-white"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-[#11141D] hover:bg-[#2A2F3D] text-white font-medium py-4 px-6 rounded-xl transition-all shadow-lg shadow-gray-900/10 flex items-center justify-center mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Get Your Proposal'
                  )}
                </button>
                <p className="text-xs text-gray-400 text-center mt-6">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service.
                </p>
              </form>
            )}
          </motion.div>
          
        </div>
      </Container>
    </section>
  );
}
