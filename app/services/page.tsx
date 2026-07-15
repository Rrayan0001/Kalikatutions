import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServicesHero from '../components/ServicesHero';

export const metadata: Metadata = {
  title: 'Our Courses & Services | Kalika Tuition',
  description: 'Explore the diverse educational programs offered at Kalika Tuition, including School Tuitions (Preschool to 12th), Brain Development, Abacus, Vedic Maths, Coding, and Language courses.',
};

export default function ServicesPage() {
  return (
    <main className="page-shell min-h-[100svh] bg-white">
      <Navbar />
      <ServicesHero />
      <Footer />
    </main>
  );
}
