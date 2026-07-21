import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';

const TrustedCompanies = dynamic(() => import('@/components/TrustedCompanies/TrustedCompanies'));
const Features = dynamic(() => import('@/components/Features/Features'));
const Programs = dynamic(() => import('@/components/Programs/Programs'));
const WhyChooseUs = dynamic(() => import('@/components/WhyChooseUs/WhyChooseUs'));
const Testimonials = dynamic(() => import('@/components/Testimonials/Testimonials'));
const FAQ = dynamic(() => import('@/components/FAQ/FAQ'));
const CTA = dynamic(() => import('@/components/CTA/CTA'));
const Footer = dynamic(() => import('@/components/Footer/Footer'));

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Features />
      <Programs />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
