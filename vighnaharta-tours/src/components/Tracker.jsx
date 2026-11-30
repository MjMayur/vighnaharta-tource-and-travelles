import { useEffect, useRef, useState } from "react";
import { BUSES } from "../data";

export default function Tracker() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0.12);
  const path = useRef(null);
  const [pos, setPos] = useState({ x: 70, y: 330 });
  const b = BUSES[i];
  useEffect(() => {
    let raf;
    const tick = () => {
      setT((v) => (v > 1 ? 0.05 : v + 0.0006));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    const p = path.current;
    if (p) setPos(p.getPointAtLength(p.getTotalLength() * t));
  }, [t, i]);
  const mins = Math.round(b.mins * (1 - t));
  const stopAt = (f) => {
    const p = path.current;
    return p ? p.getPointAtLength(p.getTotalLength() * f) : { x: 0, y: 0 };
  };
  const s1 = stopAt(0.35), s2 = stopAt(0.7);
  return (
    <section id="tracking" className="sec">
      <div className="wrap">
        <div className="head"><h2>Live bus tracking</h2><p>Share the tracker link with your group so everyone knows where the bus is. This is a demo view.</p></div>
        <div className="track">
          <div className="map">
            <svg viewBox="0 0 640 400" role="img" aria-label="Live bus route map">
              <rect width="640" height="400" fill="#f6f1e3" />
              <path d="M0 90C120 70 200 140 330 120S560 40 640 70V0H0Z" fill="#dcedf3" />
              <path d="M0 330C140 300 230 360 360 340S560 290 640 330V400H0Z" fill="#e6f0dc" />
              <g stroke="#fff" strokeWidth="10" fill="none"><path d="M60 0V400M220 0V400M420 0V400M580 0V400M0 150H640M0 260H640" /></g>
              <path ref={path} d={b.d} fill="none" stroke="#c9840b" strokeWidth="7" strokeLinecap="round" />
              <circle cx="70" cy="330" r="9" fill="#5fa896" /><circle cx="570" cy="70" r="9" fill="#f4b942" />
              <circle cx={s1.x} cy={s1.y} r="6" fill="#fff" stroke="#c9840b" strokeWidth="3" />
              <circle cx={s2.x} cy={s2.y} r="6" fill="#fff" stroke="#c9840b" strokeWidth="3" />
              <g transform={`translate(${pos.x},${pos.y})`}>
                <circle r="26" fill="#f4b942" opacity=".3" />
                <circle r="15" fill="#c9840b" stroke="#fff" strokeWidth="3" />
                <text y="5" fontSize="14" textAnchor="middle">🚌</text>
              </g>
            </svg>
          </div>
          <div className="panel">
            <label htmlFor="bus"><b>Choose a bus</b></label>
            <select id="bus" value={i} onChange={(e) => { setI(+e.target.value); setT(0.12); }}>
              {BUSES.map((x, k) => <option key={k} value={k}>{x.id}</option>)}
            </select>
            <div className="row"><span>Status</span><b><span className="dot" />On the way</b></div>
            <div className="row"><span>Speed</span><b>{48 + Math.round(8 * Math.sin(t * 40))} km/h</b></div>
            <div className="row"><span>Next stop</span><b>{t < 0.35 ? b.stops[0] : t < 0.7 ? b.stops[1] : b.stops[2]}</b></div>
            <div className="row"><span>Arrives in</span><b>{Math.floor(mins / 60)} h {mins % 60} min</b></div>
            <div className="bar"><i style={{ width: `${t * 100}%` }} /></div>
            <a className="btn ghost" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/${b.gm}`}>Open in Google Maps</a>
          </div>
        </div>
      </div>
    </section>
  );
}
