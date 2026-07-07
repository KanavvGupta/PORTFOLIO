import Navbar from "@/components/Navbar";
import HeroIntro from "@/components/HeroIntro";
import StackOverview from "@/components/StackOverview";
import SystemsSection from "@/components/SystemsSection";
import QuoteCubeSection from "@/components/QuoteCubeSection";
import ModelGridSection from "@/components/ModelGridSection";
import ExpectationSection from "@/components/ExpectationSection";
import ArchiveSection from "@/components/ArchiveSection";
import WordCloudSection from "@/components/WordCloudSection";
import FooterSection from "@/components/FooterSection";
import TickerBand from "@/components/TickerBand";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroIntro />
      <StackOverview />
      <SystemsSection />
      <QuoteCubeSection />
      <ModelGridSection />
      <ExpectationSection />
      <ArchiveSection />
      <WordCloudSection />
      <FooterSection />
      <TickerBand />
    </main>
  );
}
