import Loader from "@/components/Loader";
import CursorFollower from "@/components/CursorFollower";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <CursorFollower />
      <div className="grain-overlay" />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <Portfolio />
        <Services />
        <Process />
        <Reviews />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
