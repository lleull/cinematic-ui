import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import starterBg from "./../assets/starter/particle.jpg";

import HallOfZeroLimits from "./HallOfZeroLimits";
import LogoList from "./LogoList";

const LogoWrapper = ({ loadingProgress }) => {
  const leftSpriteRef = useRef(null);
  const rightSpriteRef = useRef(null);
  const hallRef = useRef(null);
  const progressBarContainerRef = useRef(null);
  const progressBarRef = useRef(null);
  const percentageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      leftSpriteRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.out" },
    )
      .fromTo(
        rightSpriteRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.8", // Overlap with previous animation
      )
      .fromTo(
        hallRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
        "-=0.8",
      )
      .fromTo(
        progressBarContainerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5",
      );
  }, []);

  useEffect(() => {
    if (loadingProgress > 0) {
      gsap.to(progressBarRef.current, {
        width: `${loadingProgress}%`,
        duration: 0.3,
        ease: "power1.out",
      });

      gsap.to(percentageRef.current, {
        x: (loadingProgress / 100) * progressBarContainerRef.current?.offsetWidth || 0,
        duration: 0.3,
        ease: "power1.out",
      });
    }
  }, [loadingProgress]);

  return (
    <>
      <div
        style={{
          backgroundImage: `url(${starterBg})`,
          backgroundSize: "cover",
        }}
        className="w-full z-[99999] overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black z-10"></div>
        <div className="flex w-full flex-col items-center justify-center min-h-screen">
          <LogoList />

          <div className="flex flex-col w-['34px'] z-[9999]" ref={hallRef}>
            <HallOfZeroLimits />
            <div className="mt-8 w-full z-[9999] max-w-md relative" ref={progressBarContainerRef}>
              <div className="w-full h-[2px] bg-gray-600 rounded-full overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-green-500 transition-all duration-300 ease-out"
                  style={{ width: "0%" }}
                />
              </div>

              <div
                ref={percentageRef}
                className="absolute z-[9999] -bottom-8 text-white text-sm font-bold  px-2 py-1 rounded-md"
                style={{ left: "0%", transform: "translateX(-50%)" }}
              >
                {loadingProgress}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LogoWrapper;
