import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import VideoSection from "./components/VideoSection";
import CabinetSolutions from "./components/CabinetSolutions";
import TopDesigns from "./components/TopDesigns";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";


export default function Page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <VideoSection />
      <CabinetSolutions />
      <TopDesigns />
      <TestimonialsSection />
      <FAQSection />
      <Footer/>
      {/* <Footer /> */}
    </>
  );
}
