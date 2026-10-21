"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, ShoppingCart, TriangleAlert } from "lucide-react";

// Chhoti (390px) copies of app screens: public/prototype/show-*.webp
const SCREENS = ["dashboard", "pos-billing", "sales-hub", "inventory"];

export default function PhoneShowcase() {
  const [i, setI] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  // Screen se bahar ho to saari animation ruk jaye (smooth scrolling ke liye)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setI((v) => (v + 1) % SCREENS.length), 9000);
    return () => clearInterval(t);
  }, [visible]);

  return (
    <div ref={ref} className={`shot showcase ${visible ? "" : "paused"}`}>
      <div className="showcase-glow" />
      <div className="showcase-ring" />
      <div className="showcase-ring r2" />

      <div className="chip-float c1" style={{ "--d": "0s" }}>
        <BarChart3 size={14} /> <span><b>£48,290</b><small>Revenue</small></span>
      </div>
      <div className="chip-float c2" style={{ "--d": "1.2s" }}>
        <TriangleAlert size={14} /> <span><b>2 items</b><small>Low stock</small></span>
      </div>
      <div className="chip-float c3" style={{ "--d": "2.4s" }}>
        <ShoppingCart size={14} /> <span><b>£44.98</b><small>POS sale</small></span>
      </div>

      <div className="phone-live">
        <div className="phone-notch" />
        {SCREENS.map((s, k) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s}
            src={`/prototype/show-${s}.webp`}
            alt=""
            draggable={false}
            decoding="async"
            className={`phone-screen ${k === i ? "on" : ""}`}
          />
        ))}
        <div className="phone-dots">
          {SCREENS.map((s, k) => (
            <i key={s} className={k === i ? "on" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}
