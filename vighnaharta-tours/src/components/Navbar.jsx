import { useState } from "react";
import Logo from "./Logo";

const LINKS = [["fleet", "Fleet"], ["services", "Services"], ["packages", "Packages"], ["trips", "Trips"], ["reviews", "Reviews"], ["tracking", "Tracking"], ["contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <div className="wrap nav">
        <a className="logo" href="#top" aria-label="Vighnaharta Tours and Travels home"><Logo /></a>
        <ul className={open ? "open" : ""}>
          {LINKS.map(([h, l]) => <li key={h}><a href={`#${h}`} onClick={() => setOpen(false)}>{l}</a></li>)}
        </ul>
        <div className="navR">
          <a className="btn gold sm" href="#contact">Book a ride</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        </div>
      </div>
    </nav>
  );
}
