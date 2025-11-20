import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ImageSection from './components/ImageSection';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <ImageSection />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
