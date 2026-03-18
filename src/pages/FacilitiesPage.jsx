import Navbar from "../components/Navbar";
import FacilitiesHero from "../components/FacilityHero";
import FacilitiesIcons from "../components/FacilitiesIcons";
import Footer from "../components/Footer";
import FacilitiesDetailsSection from "../components/FacilitiesDetailsSection";

export default function FacilitiesPage() {
  return (
    <>
      <Navbar />
      <FacilitiesHero />
      <FacilitiesIcons />
      <FacilitiesDetailsSection />
      <Footer />
    </>
  );
}