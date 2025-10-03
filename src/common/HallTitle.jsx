import { useMemo, useEffect, useRef } from "react";
import { gsap } from "gsap";
import DecryptedText from "./DecryptedText";
import backgroundImage from "../assets/pexels1.jpg";

const generateParticles = (count) => {
  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 5,
      opacity: 0.25 + Math.random() * 0.75,
      shape: ["circle", "square", "diamond"][Math.floor(Math.random() * 3)],
    });
  }
  return particles;
};

const HallTitle = ({ onEnter, onCover, onAnimationComplete }) => {
  const theRef = useRef(null);
  const hallRef = useRef(null);
  const ofRef = useRef(null);
  const mainTitleRef = useRef(null);
  const diamondRef = useRef(null);
  const particles = useMemo(() => generateParticles(40), []);

  useEffect(() => {
    const elements = [theRef.current, hallRef.current, ofRef.current].filter(Boolean);
    const mainTitle = [mainTitleRef.current].filter(Boolean);
    if (elements.length === 0) return;

    gsap
      .timeline()

      .fromTo(
        elements,
        {
          y: -30,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: "power4.out",
          stagger: 0.1,
        },
      )
      .fromTo(
        mainTitle,
        {
          y: 30,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 2,
          ease: "elastic.out(1, 0.6)",
        },
        "-=0.4",
      );
  }, []);

  useEffect(() => {
    if (onEnter && diamondRef.current) {
      const diamond = diamondRef.current;
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;

      const animatedDiamond = document.createElement("div");
      animatedDiamond.className = "fixed inset-0 z-[1000000]";

      const diamondShape = document.createElement("div");
      diamondShape.className = "absolute rotate-45";

      const outline = document.createElement("div");
      outline.className = "absolute rotate-45 pointer-events-none";

      const originalRect = diamond.getBoundingClientRect();
      const centerX = originalRect.left + originalRect.width / 2;
      const centerY = originalRect.top + originalRect.height / 2;

      gsap.set([diamondShape, outline], {
        left: centerX,
        top: centerY,
        x: "-50%",
        y: "-50%",
        width: originalRect.width,
        height: originalRect.height,
      });

      gsap.set(diamondShape, {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.72)), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow: "0 0 22px rgba(16,185,129,0.65)",
        borderRadius: 2,
      });

      gsap.set(outline, {
        border: "2px solid rgba(16,185,129,0.9)",
        boxShadow:
          "0 0 0 2px rgba(16,185,129,0.35), 0 0 24px rgba(16,185,129,0.75), inset 0 0 12px rgba(16,185,129,0.35)",
      });

      animatedDiamond.appendChild(outline);
      animatedDiamond.appendChild(diamondShape);
      document.body.appendChild(animatedDiamond);

      const maxDimension = Math.max(screenWidth, screenHeight);
      const initialSize = Math.max(originalRect.width, originalRect.height);
      const scale = (maxDimension / initialSize) * 2;
      gsap.to([diamondShape, outline], {
        duration: 1.1,
        scale: scale,
        ease: "power2.inOut",
        onComplete: () => {
          onCover && onCover();
          gsap.to([diamondShape, outline], {
            duration: 0.5,
            autoAlpha: 0,
            ease: "power2.out",
            onComplete: () => {
              if (animatedDiamond.parentNode) {
                animatedDiamond.parentNode.removeChild(animatedDiamond);
              }
              onAnimationComplete && onAnimationComplete();
            },
          });
        },
      });

      gsap.to(diamond, {
        duration: 0.3,
        scale: 1.1,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
        boxShadow: "0 0 14px rgba(16,185,129,0.8)",
      });
    }
  }, [onEnter]);

  return (
    <div className="relative w-full flex items-center justify-center select-none ">
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <span
            key={i}
            className={`absolute bg-white ${
              p.shape === "circle" ? "rounded-full" : p.shape === "square" ? "" : "rotate-45"
            } animate-fallParticle shadow-[0_0_8px_rgba(255,255,255,0.85)]`}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center justify-center ">
        <div className="flex h-auto items-start gap-3 marcellus-regular text-white tracking-widest">
          <span ref={theRef} className="text-base mt-2 flex items-start h-full md:text-xl">
            THE
          </span>
          <div className="relative flex items-end">
            <div className="absolute w-10 -top-3 -left-8 right-[-2rem] h-[2px] bg-emerald-500/30 blur-[0.5px]" />
            <div className="absolute w-10 -bottom-3 -left-8 right-[-2rem] h-[2px] bg-emerald-500/30 blur-[0.5px]" />
            <span
              ref={hallRef}
              className="quintessential-regular text-5xl sm:text-6xl md:text-7xl lg:text-8xl drop-shadow-[0_0_18px_rgba(16,185,129,0.7)]"
            >
              HALL
            </span>
            <span
              ref={ofRef}
              className="text-base mb-2Ex ml-2 h-full flex items-end md:text-xl tracking-wider"
            >
              OF
            </span>
          </div>
        </div>

        <h2
          ref={mainTitleRef}
          className="robot-bold relative text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-none drop-shadow-[0_0_22px_rgba(16,185,129,0.75)]"
        >
          <div className="w-full absolute top-1 flex fex-row items-center gap-4">
            <div className="w-[80px]  bg-green-700/50 h-[2px]" />
            <h2 className="text-[6px] text-white">A A A S ^ S </h2>

            <div className="w-[20px] bg-green-700/50 h-[2px]" />
          </div>
          ZER
          <span className="relative inline-block">
            O
            <div
              ref={diamondRef}
              className="absolute top-[55%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 bg-white rotate-45 transition-colors duration-300 shadow-[0_0_10px_rgba(16,185,129,0.8)] ring-2 ring-emerald-400/80"
            />
          </span>
          LIMITS
          <div className="w-full absolute bottom--1 right-0 mt-2 flex fex-row items-center justify-end gap-4">
            <div className="w-[80px]  bg-green-700/50 h-[2px]" />
            <h2 className="text-[6px] text-white">X S A A S ^ S </h2>
            <div className="w-[20px] bg-green-700/50 h-[2px]" />
          </div>
        </h2>
      </div>
    </div>
  );
};

export default HallTitle;
