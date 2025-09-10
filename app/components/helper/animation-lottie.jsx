"use client"; // Make sure this runs only on client
import { useEffect, useRef } from "react";
import lottie from "lottie-react";

function AnimationLottie({ animationPath, loop = true, autoplay = true, className }) {
  const container = useRef(null);

  useEffect(() => {
    if (container.current) {
      const anim = lottie.loadAnimation({
        container: container.current,
        renderer: "svg",
        loop,
        autoplay,
        path: animationPath,
      });

      return () => anim.destroy(); // cleanup on unmount
    }
  }, [animationPath, loop, autoplay]);

  return <div ref={container} className={className}></div>;
}

export default AnimationLottie;
