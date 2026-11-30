import { useState } from "react";
import { REVIEWS, REVIEW_VIDEO } from "../data";
import Reveal from "./Reveal";
import ShowMore from "./ShowMore";

function ReviewVideo() {
  const v = REVIEW_VIDEO;
  return (
    <aside className="vbox">
      <div className="vtitle">Watch a traveller's review</div>
      <div className="vframe">
        {!v ? <div className="vph"><span>▶</span><small>Add your customer review video in REVIEW_VIDEO</small></div>
          : v.includes("youtube") ? <iframe src={v} title="Customer review video" allowFullScreen />
          : <video src={v} controls playsInline />}
      </div>
    </aside>
  );
}

export default function Reviews() {
  const [n, setN] = useState(6);
  return (
    <section id="reviews" className="sec white"><div className="wrap">
      <div className="head"><h2>What our travellers say</h2><p>Over 10,000 happy customers and counting.</p></div>
      <div className="revWrap">
        <div>
          <div className="grid rev">{REVIEWS.slice(0, n).map((r, i) => <Reveal className={"card" + (i >= 6 ? " pop" : "")} key={r.name} d={(i % 6) * 0.08}>
            <div className="stars" aria-label="5 stars">★★★★★</div>
            <p>“{r.text}”</p>
            <footer><span className="av">{r.name[0]}</span><div><b>{r.name}</b><small>{r.trip}</small></div></footer>
          </Reveal>)}</div>
          <ShowMore shown={n} total={REVIEWS.length} label="reviews" onClick={() => setN(REVIEWS.length)} />
        </div>
        <ReviewVideo />
      </div>
    </div></section>
  );
}
