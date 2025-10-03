import React, { useEffect, useRef } from "react";
import sprite from "./../assets/starter/logo-sprite.png";
import wakanda from "./../assets/starter/wakandaa.png";
import gsap from "gsap";
const LogoList = () => {
  const leftSpriteRef = useRef(null);
  const rightSpriteRef = useRef(null);
  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      leftSpriteRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.out" },
    ).fromTo(
      rightSpriteRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.out" },
      "-=0.8",
    );
  }, []);
  return (
    <div className="flex mb-5 z-[9999] flex-row items-center gap-2">
      <img ref={leftSpriteRef} src={sprite} alt="logo" className="w-24 h-16" />
      <span className="bg-none rounded-full px-4 py-2 text-white">+</span>
      <img ref={rightSpriteRef} src={wakanda} alt="logo" className="w-36 h-16" />
    </div>
  );
};

export default LogoList;
