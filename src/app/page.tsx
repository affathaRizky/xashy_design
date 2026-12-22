import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Workflow from "@/components/Workflow";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <main className="min-h-screen relative overflow-x-hidden bg-obsidian text-bone">
        <Navbar />
        <Hero />
        <Marquee />
        <Services />
        <Workflow />
        <Contact />
        <Footer />
      </main>
    </>
  );
}