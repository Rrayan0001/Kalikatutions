import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ImageSection from './components/ImageSection';
import CoursePreview from './components/CoursePreview';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WelcomeAnimation from './components/WelcomeAnimation';

export default function Home() {
  return (
    <main className="page-shell min-h-[100svh] bg-white">
      <WelcomeAnimation />
      <Navbar />
      <Hero />
      <About />
      <ImageSection />
      <CoursePreview />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
