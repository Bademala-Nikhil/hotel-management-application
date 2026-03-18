import Navbar from "../components/Navbar";
import AboutStorySection from "../components/AboutStorySection";
import Footer from "../components/Footer";
import AboutHero from "../components/AboutHero";
import AboutSliderSection from "../components/AboutSliderSection";
import AboutMovingGallery from "../components/AboutMovingGallery";
import WhyChooseUs from "../components/WhyChooseUs";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutHero />
      <AboutStorySection />
      <AboutSliderSection />
      <AboutMovingGallery />
      <WhyChooseUs />
      <Footer />
    </>
  );
}