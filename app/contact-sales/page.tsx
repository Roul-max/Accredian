import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import CTA from '@/components/CTA/CTA';

export default function ContactSales() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow pt-20">
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
