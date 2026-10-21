"use client";

// Mouse ke saath card ke andar glow follow karta hai.
export default function CardGlow({ children, className = "", ...rest }) {
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <div className={`card ${className}`} onMouseMove={onMove} {...rest}>
      {children}
    </div>
  );
}
