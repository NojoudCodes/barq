import Hero from "../components/layout/Hero";
import Howitworks from "../components/sections/Howitworks";
import Restaurants from "../components/sections/Restaurants";
import OurOffers from "../components/sections/OurOffers";
import DownloadApp from "../components/sections/DownloadApp";
import Cta from "../components/sections/Cta";
import Navbar from "../components/layout/Navbar";

export default function Home() {
  return (
    <>
      <header className="min-h-screen bg-background pt-4">
        <Navbar />
        <Hero />
        <Cta />
        <Howitworks />
        <OurOffers />
        <Restaurants />
        <DownloadApp />        
      </header>
    </>
  );
}