import { FLEET } from "../data";
import Reveal from "./Reveal";

export default function Fleet() {
  return (
    <section id="fleet" className="sec"><div className="wrap">
        <div className="head"><h2>Our fleet</h2><p>Every vehicle is cleaned, serviced and checked before it leaves.</p></div>
        <div className="fleetGrid">{FLEET.map(([e, s, n, d, ch], i) =>
          <Reveal className="fcard" key={n + s} d={(i % 3) * 0.15}>
            <span className="fseat">{s} seats</span>
            <div className="fv">{e}</div>
            <h3>{n}</h3><p>{d}</p>
            <div className="fch">{ch.map((c) => <span key={c}>{c}</span>)}</div>
          </Reveal>)}</div>
      </div></section>
  );
}
