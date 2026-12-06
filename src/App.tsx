import { useState } from 'react';
import { AdmissionsAndCalendarSection } from './components/AdmissionsAndCalendarSection';
import { CampusSection } from './components/CampusSection';
import { CurriculumSection } from './components/CurriculumSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LeadershipAndProofSection } from './components/LeadershipAndProofSection';
import { NewsDetailModal, ProspectusModal, SpaceDetailModal } from './components/Modals';
import { NewsAndEventsSection } from './components/NewsAndEventsSection';
import { TourBookingSection } from './components/TourBookingSection';
import { CampusSpace, NewsItem } from './data/schoolData';

export default function App() {
  const [selectedSpace, setSelectedSpace] = useState<CampusSpace | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [prospectusOpen, setProspectusOpen] = useState(false);

  const [preselectedStage, setPreselectedStage] = useState('');
  const [preselectedTourDate, setPreselectedTourDate] = useState('');

  const scrollToTourBooking = () => {
    const el = document.getElementById('tour-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookTourWithStage = (stageLabel: string) => {
    setPreselectedStage(stageLabel);
    scrollToTourBooking();
  };

  const handleReserveOpenMorning = (tourDateValue: string) => {
    setPreselectedTourDate(tourDateValue);
    scrollToTourBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header onBookTour={scrollToTourBooking} />

      <main className="flex-1">
        <HeroSection
          onBookTour={scrollToTourBooking}
          onOpenProspectus={() => setProspectusOpen(true)}
        />
        <CurriculumSection />
        <CampusSection onSelectSpace={setSelectedSpace} />
        <LeadershipAndProofSection />
        <AdmissionsAndCalendarSection onBookTourWithStage={handleBookTourWithStage} />
        <NewsAndEventsSection onSelectNews={setSelectedNews} />
        <TourBookingSection
          preselectedStage={preselectedStage}
          preselectedTourDate={preselectedTourDate}
        />
      </main>

      <Footer />

      <SpaceDetailModal
        space={selectedSpace}
        onClose={() => setSelectedSpace(null)}
        onBookTour={scrollToTourBooking}
      />

      <NewsDetailModal
        item={selectedNews}
        onClose={() => setSelectedNews(null)}
        onReserveOpenMorning={handleReserveOpenMorning}
      />

      <ProspectusModal
        isOpen={prospectusOpen}
        onClose={() => setProspectusOpen(false)}
        onBookTour={scrollToTourBooking}
      />
    </div>
  );
}
