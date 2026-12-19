import { useCallback, useState } from "react";
import { Phone } from "lucide-react";
import Navbar from "./components/Navbar";
import BookingModal from "./components/BookingModal";
import Hero from "./sections/Hero";
import TrustBar from "./sections/TrustBar";
import About from "./sections/About";
import Services from "./components/Services";
import HowItWorks from "./sections/HowItWorks";
import CallToAction from "./sections/CallToAction";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import { PHONE_LINK } from "./data/contact";

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = useCallback(() => setBookingOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  return (
    <>
      <Navbar onBook={openBooking} />

      <main>
        <Hero onBook={openBooking} />
        <TrustBar />
        <About />
        <Services onBook={openBooking} />
        <HowItWorks />
        <CallToAction onBook={openBooking} />
        <Contact onBook={openBooking} />
      </main>
      <Footer />
      <a
        className="mobile-call-float"
        href={PHONE_LINK}
        aria-label="Call Tokuma Dish at 0912089253"
      >
        <Phone size={23} />
      </a>
      <BookingModal isOpen={bookingOpen} onClose={closeBooking} />
    </>
  );
}

export default App;
