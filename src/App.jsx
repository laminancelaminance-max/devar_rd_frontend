import Navbar from './Component/Navbar';
import AboutUs from './Component/AboutUs';
import ServicesSection from './Component/ServicesSection';
import OurProject from './Component/Project';
import Ourteam from './Component/Feature';
import TeamSection from './Component/TeamSection';
import TestimonialSlider from './Component/TestimonialSlider';
import FeatureSubscribeSection from './Component/FeatureSubscribeSection';
import ContactSection from './Component/Footer';
import HeroSection from './Component/Herosection';

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutUs />
      <OurProject />
      <ServicesSection />
      <Ourteam />
      <TeamSection />
      <FeatureSubscribeSection />
      <ContactSection />
    </>
  );
}

export default App;