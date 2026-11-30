import { REGIONS, wa } from "../data";

export default function AllIndia() {
  return (
    <section className="sec"><div className="wrap india">
      <div><h2>Service available all over India</h2><p>Start from Nashik or any city. Our cars and buses go to every state with experienced drivers who know the routes.</p>
        <a className="btn gold" target="_blank" rel="noopener noreferrer" href={wa("Hello, I need a vehicle for a trip outside Maharashtra.")}>Plan your route</a></div>
      <div className="chips">{REGIONS.map((r) => <span key={r}>{r}</span>)}</div>
    </div></section>
  );
}
