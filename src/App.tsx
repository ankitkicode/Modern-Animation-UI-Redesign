import { Navbar } from "./components/landing/Navbar";
import { Hero } from "./components/landing/Hero";
import { ExploreNFTs } from "./components/landing/ExploreNFTs";
import { TrendingCrypto } from "./components/landing/TrendingCrypto";
import { WhyChooseUs } from "./components/landing/WhyChooseUs";
import { LatestWork } from "./components/landing/LatestWork";
import { Contact } from "./components/landing/Contact";
import { Footer } from "./components/landing/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#131218] font-sans overflow-x-hidden selection:bg-[#d82da8] selection:text-white">
      <Navbar />
      <Hero />
      <ExploreNFTs />
      <TrendingCrypto />
      <WhyChooseUs />
      <LatestWork />
      <Contact />
      <Footer />
    </div>
  );
}
