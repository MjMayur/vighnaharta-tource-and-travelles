import { SERVICES } from "../data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="sec"><div className="wrap">
      <div className="head"><h2>Our services</h2><p>Rent a car or a bus for a day, a week or a whole yatra.</p></div>
      <div className="grid">{SERVICES.map(([e, n, d], i) => <Reveal className="card" key={n} d={(i % 4) * 0.1}><div className="sv">{e}</div><h3>{n}</h3><p>{d}</p></Reveal>)}</div>
    </div></section>
  );
}
