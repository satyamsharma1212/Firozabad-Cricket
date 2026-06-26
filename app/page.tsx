import Navbar from "@/src/components/layout/Navbar";
import Hero from "@/src/components/home/Hero";
import About from "@/src/components/home/About";
import Programs from "@/src/components/home/Programs";
import Facilities from "@/src/components/home/Facilities";
import Coaches from "@/src/components/home/Coaches";
import Gallery from "@/src/components/home/Gallery";
import Testimonials from "@/src/components/home/Testimonials";
import Achievements from "@/src/components/home/Achievements";
import Footer from "@/src/components/layout/Footer";

 export default function Home() {
  return (
    <>

      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Coaches />
      <Gallery />
      <Testimonials />
      <Achievements />
      <Footer />
    </>
  );
}