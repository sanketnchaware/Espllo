import CandleImage from "@/components/Home/CandleImage";
import FAQSection from "@/components/Home/FAQSection";
import Features from "@/components/Home/Features";
import Hero from "@/components/Home/Hero";
import Trending from "@/components/Home/Trending";


export default function Home() {
  return (
    <div>
      <Hero />
      <Trending />
      <Features />
      <CandleImage />
      <FAQSection />
    </div>
  );
}
