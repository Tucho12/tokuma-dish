import { useCallback, useEffect, useState } from "react";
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

  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    if (!revealItems.length) return undefined;

    const showAll = () => {
      revealItems.forEach((item) => item.classList.add("is-revealed"));
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      showAll();
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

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
