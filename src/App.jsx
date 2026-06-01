import Navbar        from './components/layout/Navbar';
import Footer        from './components/layout/Footer';
import Hero          from './components/sections/Hero';
import Programs      from './components/sections/Programs';
import About         from './components/sections/About';
import Trainers      from './components/sections/Trainers';
import ClassSchedule from './components/sections/ClassSchedule';
import Pricing       from './components/sections/Pricing';
import Testimonials  from './components/sections/Testimonials';
import Contact       from './components/sections/Contact';
import AIDrawerFAB   from './components/ui/AIDrawerFAB';

function App() {
  return (
    <div className="min-h-screen bg-[#060810] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Programs />
      <About />
      <Trainers />
      <ClassSchedule />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
      {/* AI Coach FAB — visible on all pages, all screens */}
      <AIDrawerFAB />
    </div>
  );
}
export default App;