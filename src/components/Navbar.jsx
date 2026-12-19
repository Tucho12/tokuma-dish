import { useState } from "react";
import { Menu, X, Phone, CalendarDays } from "lucide-react";
import { PHONE_LINK } from "../data/contact";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onBook }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const handleNavClick = (label) => {
    setActive(label);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="nav-pill">
          <a
            href="#home"
            className="brand"
            aria-label="Tokuma Dish home"
            onClick={() => handleNavClick("Home")}
          >
            <img
              src="/logo.png"
              alt="Tokuma Dish"
              className="h-12 w-18 shrink-0 object-contain sm:h-14 sm:w-21 max-[400px]:h-[clamp(2rem,12vw,3rem)] max-[400px]:w-[clamp(3rem,18vw,4.5rem)]"
            />
          </a>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={active === item.label ? "active" : ""}
                onClick={() => handleNavClick(item.label)}
              >
                {item.label}
              </a>
            ))}
          </nav>

        </div>

        <div className="nav-actions">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          <button className="btn btn-copper" onClick={onBook}>
            <CalendarDays size={18} />
            <span>Book a Technician</span>
          </button>

          <a className="btn btn-green" href={PHONE_LINK}>
            <Phone size={18} />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </header>
  );
}
