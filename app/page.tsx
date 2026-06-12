import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ShopByCategory from "@/components/ShopByCategory";
import NewArrivals from "@/components/NewArrivals";
import ShopByOccasion from "@/components/ShopByOccasion";
import ShopByMaterial from "@/components/ShopByMaterial";
import BestSellers from "@/components/BestSellers";
import CompareClassics from "@/components/CompareClassics";
import OurStory from "@/components/OurStory";
import NationwideDelivery from "@/components/NationwideDelivery";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ShopByCategory />
      <NewArrivals />
      <ShopByOccasion />
      <ShopByMaterial />
      <BestSellers />
      <CompareClassics />
      <OurStory />
      <NationwideDelivery />
      <FAQ />
      <Footer />
    </main>
  );
}
