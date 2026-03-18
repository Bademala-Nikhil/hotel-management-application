import Navbar from "../components/Navbar";
import RoomHero from "../components/RoomsHero";
import AmenitiesSection from "../components/AmenitiesSection";
import NearbyPlaces from "../components/NearbyPlaces";
import Footer from "../components/Footer";
import RoomsSection from "../components/RoomsSection";

export default function RoomsPage() {
  return (
    <>
      <Navbar />
      <RoomHero />
      <AmenitiesSection />
      <RoomsSection />
      <NearbyPlaces />
      <Footer />
    </>
  );
}