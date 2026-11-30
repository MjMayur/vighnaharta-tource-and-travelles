import { useState } from "react";
import { CONTACT, wa } from "../data";

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", seats: "5–7 seats", note: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    window.open(wa(`Hello, I am ${f.name} (${f.phone}). Vehicle: ${f.seats}. Trip details: ${f.note}`), "_blank", "noopener");
    setSent(true);
  };
  return (
    <section id="contact" className="sec">
      <div className="wrap contact">
        <div>
          <h2>Plan your trip with us</h2>
          <p>Tell us where you are going and how many people are travelling. We reply with a quote.</p>
          <div className="links">
            <a className="btn wa" target="_blank" rel="noopener noreferrer" href={wa()}>WhatsApp us</a>
            <a className="btn ig" target="_blank" rel="noopener noreferrer" href={`https://instagram.com/${CONTACT.instagram}`}>Instagram</a>
            <a className="btn gold" href={`tel:+${CONTACT.phone}`}>Call now</a>
            <a className="btn mail" href={`mailto:${CONTACT.email}`}>Email us</a>
          </div>
          <p className="small">{CONTACT.email} · {CONTACT.address}</p>
        </div>
        <form onSubmit={submit}>
          <input aria-label="Name" placeholder="Your name" required value={f.name} onChange={set("name")} />
          <input aria-label="Phone" placeholder="Phone number" required value={f.phone} onChange={set("phone")} />
          <select aria-label="Seats" value={f.seats} onChange={set("seats")}>
            {["5–7 seats", "12 seats", "17–26 seats", "35–50 seats"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <textarea aria-label="Trip details" rows="3" placeholder="Destination and travel dates" value={f.note} onChange={set("note")} />
          <button className="btn gold" type="submit">{sent ? "Opening WhatsApp…" : "Send enquiry on WhatsApp"}</button>
        </form>
      </div>
    </section>
  );
}
