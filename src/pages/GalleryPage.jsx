import Navbar from "../components/Navbar";
import GalleryHero from "../components/GalleryHero";
import GallerySlider from "../components/GallerySlider";
import Footer from "../components/Footer";
import GalleryMosaic from "../components/GalleryMosaic";

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <GalleryHero />
      <GallerySlider />
      <GalleryMosaic />
      <Footer />
    </>
  );
}