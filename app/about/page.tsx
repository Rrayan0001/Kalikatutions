import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutHero from '../components/AboutHero';
import OurVision from '../components/OurVision';
import MeetOurTeam from '../components/MeetOurTeam';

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
