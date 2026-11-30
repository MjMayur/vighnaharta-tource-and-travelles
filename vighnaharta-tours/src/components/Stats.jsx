import Reveal from "./Reveal";

export default function Stats() {
  return (
    <div className="wrap stats">
        {[["10,000+", "Happy customers"], ["30+", "Successful trips"], ["5–50", "Seater vehicles"], ["100%", "Experienced drivers"]].map(([a, b], i) =>
          <Reveal className="stat" key={b} d={i * 0.12}><strong>{a}</strong><span>{b}</span></Reveal>)}
      </div>
  );
}
