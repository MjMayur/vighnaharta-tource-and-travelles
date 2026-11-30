import { CONTACT, wa } from "../data";
import Planner from "./Planner";

export default function Hero() {
  return (
    <header className="hero" id="top">
        <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
        <span className="cloud c1" aria-hidden="true">☁️</span><span className="cloud c2" aria-hidden="true">☁️</span>
        <div className="wrap heroGrid">
          <div>
            <h1 className="fu">Comfortable cars and buses for every trip, 5 to 50 seats</h1>
            <p className="fu" style={{ "--d": ".15s" }}>Family outing, wedding, school trip or pilgrimage. Pick your vehicle, meet your driver and travel with ease. Service available all over India.</p>
            <div className="cta fu" style={{ "--d": ".3s" }}>
              <a className="btn gold" href="#contact">Get a free quote</a>
              <a className="btn wa" target="_blank" rel="noopener noreferrer" href={wa()}>Chat on WhatsApp</a>
              <a className="btn ig" target="_blank" rel="noopener noreferrer" href={`https://instagram.com/${CONTACT.instagram}`}>Instagram</a>
            </div>
            <div className="trust fu" style={{ "--d": ".45s" }}>{["✓ Verified drivers", "✓ Clean AC vehicles", "✓ 24/7 support", "✓ All India permits"].map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <Planner />
        </div>
        <div className="wrap"><div className="road" aria-hidden="true">
          <span className="rb" style={{ animationDelay: "-2s" }}>🚌</span>
          <span className="rb" style={{ animationDelay: "-9s", animationDuration: "18s" }}>🚗</span>
          <span className="rb" style={{ animationDelay: "-13s", animationDuration: "16s" }}>🚐</span>
        </div></div>
      </header>
  );
}
