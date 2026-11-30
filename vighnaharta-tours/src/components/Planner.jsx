import { useState } from "react";
import { VEHICLES, wa } from "../data";

export default function Planner() {
  const [n, setN] = useState(12);
  const v = VEHICLES.find((x) => n <= x[0]);
  return (
    <div className="planner fu" style={{ "--d": ".2s" }}>
      <h3>Find your ride</h3>
      <p>Drag to set how many people are travelling.</p>
      <input type="range" min="1" max="50" value={n} onChange={(e) => setN(+e.target.value)} aria-label="Number of travellers" />
      <div className="big"><span>{n}</span> people</div>
      <div className="rec"><span>{v[1]}</span><div><b>{v[2]}</b><small>{v[3]}</small></div></div>
      <a className="btn gold" target="_blank" rel="noopener noreferrer" href={wa(`Hello, we are ${n} people. I need a ${v[2]} quote.`)}>Get a quote on WhatsApp</a>
    </div>
  );
}
