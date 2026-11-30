import Logo from "./Logo";
import { CONTACT, SOCIAL } from "../data";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap footGrid">
        <div>
          <Logo size={52} />
          <p>Cars and buses from 5 to 50 seats for family trips, weddings, school tours and yatras across India.</p>
          <div className="social">
            {SOCIAL.map(({ name, url, Icon, color }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} style={{ "--c": color }}><Icon /></a>
            ))}
          </div>
        </div>
        <div>
          <h4>Quick links</h4>
          {[["fleet", "Our fleet"], ["services", "Services"], ["packages", "Tour packages"], ["reviews", "Reviews"], ["contact", "Contact"]].map(([h, l]) => <a key={h} href={`#${h}`}>{l}</a>)}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:+${CONTACT.phone}`}>+{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span>{CONTACT.address}</span>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} Vighnaharta Tours &amp; Travels. All rights reserved.</div>
    </footer>
  );
}
