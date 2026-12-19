import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TrustBar from "./sections/TrustBar";
import About from "./sections/About";
import Services from "./components/Services";
import HowItWorks from "./sections/HowItWorks";
import CallToAction from "./sections/CallToAction";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  const handleBooking = () => {
    document.querySelector("#contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <Navbar onBook={handleBooking} />

      <main>
        <Hero onBook={handleBooking} />
        <TrustBar />
        <About />
        <Services onBook={handleBooking} />
        <HowItWorks />
        <CallToAction onBook={handleBooking} />
        <Contact onBook={handleBooking} />
      </main>
      <Footer />
    </>
  );
}

export default App;
