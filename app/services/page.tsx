import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServicesHero from '../components/ServicesHero';

export default function ServicesPage() {
  return (
    <main className="page-shell min-h-[100svh] bg-white">
      <Navbar />
      <ServicesHero />
      <Footer />
    </main>
  );
}
