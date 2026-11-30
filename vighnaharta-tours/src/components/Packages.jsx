import { useState } from "react";
import { PACKAGES, wa } from "../data";
import Reveal from "./Reveal";
import ShowMore from "./ShowMore";

export default function Packages() {
  const [n, setN] = useState(8);
  return (
    <section id="packages" className="sec white"><div className="wrap">
      <div className="head"><h2>Tour packages</h2><p>Ready-made plans with vehicle, driver and fuel included. We can customise any of them.</p></div>
      <div className="grid">{PACKAGES.slice(0, n).map(([t, d, p, bg], i) => {
        const [c1, c2] = bg.split(",");
        return <Reveal className={"pk" + (i >= 8 ? " pop" : "")} key={t} d={(i % 4) * 0.1}>
          <div className="top" style={{ background: `linear-gradient(135deg,${c1},${c2})` }}>{t}<small>{d}</small></div>
          <div className="bd"><p>{p}</p><a target="_blank" rel="noopener noreferrer" href={wa(`Hello, I want a quote for the ${t} package.`)}>Ask for a quote</a></div>
        </Reveal>;
      })}</div>
      <ShowMore shown={n} total={PACKAGES.length} label="packages" onClick={() => setN(n + 8)} />
    </div></section>
  );
}
