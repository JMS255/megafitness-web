import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Classes from "./components/Classes";
import Schedule from "./components/Schedule";
import Pricing from "./components/Pricing";
import Trainer from "./components/Trainer";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Classes />
      <Schedule />
      <Pricing />
      <Trainer />
      <Contact />
      <Footer />
    </>
  );
}
