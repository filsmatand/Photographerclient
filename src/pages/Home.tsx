import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import About from "../pages/About"
import Services from "../pages/Services"
import Gallery from "../pages/Gallery"

export default function Home() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />

        <About/>
        <Services/>
        <Gallery/>
      </main>

      <Footer />
    </div>
  );
}