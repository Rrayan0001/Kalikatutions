import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutHero from '../components/AboutHero';
import OurVision from '../components/OurVision';
import MeetOurTeam from '../components/MeetOurTeam';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutHero />
      <OurVision />
      <MeetOurTeam />
      <Footer />
    </main>
  );
}
