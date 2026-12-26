"use client"; // ensures it runs only on client
import { useState } from "react";

function GlowCard({ children, identifier }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      id={identifier}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`transition-all duration-500 p-1 rounded-lg ${
        hover ? "shadow-[0_0_30px_rgba(99,102,241,0.7)]" : "shadow-none"
      }`}
    >
      {children}
    </div>
  );
}

export default GlowCard;
