import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import WordFromUs from "../components/WordFromUs";
import RoomsSection from "../components/RoomsSection";
import FacilitiesSection from "../components/FacilitiesSection";
import NearbyPlaces from "../components/NearbyPlaces";
import Footer from "../components/Footer";


export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WordFromUs />
      <RoomsSection />
      <FacilitiesSection />
      <NearbyPlaces />
      <Footer />
      
    </>
  );
}