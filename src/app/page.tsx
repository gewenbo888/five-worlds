import { LangProvider } from "@/components/LangContext";
import TopNav from "@/components/TopNav";
import HeroCosmos from "@/components/HeroCosmos";
import WorldSection from "@/components/WorldSection";
import Boundary from "@/components/Boundary";
import InteractionEngine from "@/components/InteractionEngine";
import CivilizationTimeline from "@/components/CivilizationTimeline";
import ProblemClassifier from "@/components/ProblemClassifier";
import ConsciousnessLab from "@/components/ConsciousnessLab";
import Forecast from "@/components/Forecast";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <LangProvider>
      <TopNav />
      <main>
        <HeroCosmos />
        <WorldSection worldKey="physical" />
        <WorldSection worldKey="biological" />
        <WorldSection worldKey="mental" />
        <WorldSection worldKey="computational" />
        <WorldSection worldKey="social" />
        <Boundary />
        <InteractionEngine />
        <CivilizationTimeline />
        <ProblemClassifier />
        <ConsciousnessLab />
        <Forecast />
        <Footer />
      </main>
    </LangProvider>
  );
}
