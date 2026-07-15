import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutHero from '../components/AboutHero';
import OurVision from '../components/OurVision';
import MeetOurTeam from '../components/MeetOurTeam';

export const metadata: Metadata = {
  title: 'About Us | Kalika Tuition',
  description: "Learn about Kalika Tuition's mission, our vision for stress-free academic success, and why parents trust our tutoring methodologies in Bengaluru.",
};

export default function AboutPage() {
  return (
    <main className="page-shell min-h-[100svh]">
      <Navbar />
      <div className="flex flex-col">
        <AboutHero />
        <OurVision />
        <MeetOurTeam />
      </div>
      <Footer />
    </main>
  );
}
