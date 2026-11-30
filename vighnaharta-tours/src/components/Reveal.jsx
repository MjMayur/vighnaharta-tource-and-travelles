import { useEffect, useRef, useState } from "react";

export default function Reveal({ d = 0, className = "", children, ...p }) {
  const ref = useRef(null);
  const [st, setSt] = useState("");
  useEffect(() => {
    const el = ref.current;
    let tm;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSt("in"); tm = setTimeout(() => setSt("in done"), 1400); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(tm); };
  }, []);
  return <div ref={ref} className={`rv ${className} ${st}`} style={{ "--d": `${d}s` }} {...p}>{children}</div>;
}
