import { useState } from "react";
import { TRIPS } from "../data";
import Reveal from "./Reveal";
import ShowMore from "./ShowMore";

function Photo({ t }) {
  const [c1, c2] = t.bg.split(",");
  return (
    <figure className="ph" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>
      {t.photo ? <img src={t.photo} alt={t.title} loading="lazy" /> : <span className="emo">{t.emoji}</span>}
      <figcaption><b>{t.title}</b><small>{t.place}</small></figcaption>
    </figure>
  );
}

export default function Gallery() {
  const [n, setN] = useState(6);
  return (
    <section id="trips" className="sec"><div className="wrap">
      <div className="head"><h2>Moments from our trips</h2><p>Real journeys with real travellers. Replace these with your own photos.</p></div>
      <div className="gallery">{TRIPS.slice(0, n).map((t, i) => <Reveal key={t.title} className={i >= 6 ? "pop" : ""} d={(i % 6) * 0.1}><Photo t={t} /></Reveal>)}</div>
      <ShowMore shown={n} total={TRIPS.length} label="moments" onClick={() => setN(n + 6)} />
    </div></section>
  );
}
