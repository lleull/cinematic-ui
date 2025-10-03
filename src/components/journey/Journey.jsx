import { useCallback, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import TitleLogo from "../../common/Logo";
import OriginStories from "../origin/OriginStories";
import FindYourGift from "../journey/pages/FindYourGift";
import EmptyStage from "../journey/pages/EmptyStage";
import GardenArrival from "../journey/pages/GardenArrival";
import Finalized from "../journey/pages/Finalized";
import img from "./../../assets/starter/particle.jpg";
import { EffectLineStraight, EffectLineStraightReverse } from "../../common/lines/effectLine";
import backroundImage from "./../../assets/pexels3.jpg";
import GiftImage from "./../../assets/pexels2.jpg";
import AdCard from "../../common/AdCard";
const EdgeControls = ({ onPrev, onNext, canGoPrev, canGoNext }) => {
  return (
    <>
      {canGoPrev && (
        <div className="absolute z-[99999999999]  left-0 top-1/2 -translate-y-1/2 pl-4 pr-10 flex items-center gap-3">
          <button
            onClick={onPrev}
            disabled={!canGoPrev}
            className="relative w-16 z-[9999] h-16 text-emerald-200 hover:text-emerald-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Previous"
          >
            <span className="absolute inset-0 octagon ring2 ring-emerald-400/20 bg-emerald-400/10 group-hover:ring-emerald-300/80 transition-colors" />
            <span className="absolute inset-2 octagon ring-1 ring-emerald-300 bg-white group-hover:ring-emerald-200/60 transition-colors" />
            <span className="relative z-10 flex items-center justify-center w-full h-full">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 19l-7-7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <EffectLineStraight />
          <span onClick={onPrev} className="tracking-widest uppercase text-xs text-emerald-200/80">
            Previous
          </span>
        </div>
      )}
      {canGoNext && (
        <div className="absolute z-[99999999999] right-0 top-1/2 -translate-y-1/2 pr-4 pl-10 flex items-center gap-3">
          <span className="tracking-widest uppercase text-xs text-emerald-200/80">Next</span>
          <EffectLineStraightReverse />
          <button
            onClick={onNext}
            disabled={!canGoNext}
            className="relative w-16 z-[9999] h-16 text-emerald-200 hover:text-emerald-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Next"
          >
            <span className="absolute inset-0 octagon ring-2 ring-emerald-400/60 bg-emerald-400/10 group-hover:ring-emerald-300/80 transition-colors" />
            <span className="absolute inset-2 octagon ring-1 ring-emerald-300 bg-white group-hover:ring-emerald-200/60 transition-colors" />
            <span className="relative z-10 flex items-center justify-center w-full h-full">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      )}
    </>
  );
};

const Journey = () => {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showFinalized, setShowFinalized] = useState(false);
  const containerRef = useRef(null);
  const pagesRef = useRef([]);

  const pages = useMemo(
    () => [
      { key: "empty", element: <EmptyStage /> },
      { key: "garden", element: <GardenArrival /> },
      { key: "gift", element: <FindYourGift /> },
      { key: "origin", element: <OriginStories /> },
    ],
    [],
  );

  const animateTo = useCallback(
    (direction) => {
      if (isAnimating) return;
      const nextIndex = index + direction;
      if (nextIndex > pages.length - 1) {
        setIsAnimating(true);
        setShowFinalized(true);
        requestAnimationFrame(() => {
          if (!containerRef.current) return;
          const overlay = containerRef.current.querySelector("[data-finalized]");
          if (overlay)
            gsap.set(overlay, { autoAlpha: 0, scale: 0.98, yPercent: 4, filter: "blur(2px)" });
          gsap.to(overlay, {
            duration: 0.9,
            autoAlpha: 1,
            scale: 1,
            yPercent: 0,
            filter: "blur(0px)",
            ease: "power3.inOut",
            onComplete: () => setIsAnimating(false),
          });
        });
        return;
      }
      if (nextIndex < 0) return;
      const currentEl = pagesRef.current[index];
      const nextEl = pagesRef.current[nextIndex];
      if (!currentEl || !nextEl) return;
      setIsAnimating(true);
      gsap.set(nextEl, {
        yPercent: 100 * direction,
        autoAlpha: 0,
        scale: 0.98,
        filter: "blur(2px)",
      });
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
      tl.to(currentEl, { duration: 0.7, yPercent: -100 * direction, autoAlpha: 0, scale: 1.02 }, 0)
        .to(nextEl, { duration: 0.7, yPercent: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)" }, 0)
        .add(() => {
          setIndex(nextIndex);
          setIsAnimating(false);
        });
    },
    [index, pages.length, isAnimating],
  );

  const lastScrollTimeRef = useRef(0);
  const onWheel = useCallback(
    (e) => {
      const now = Date.now();
      if (isAnimating || now - lastScrollTimeRef.current < 450) return;
      lastScrollTimeRef.current = now;
      if (e.deltaY > 10) {
        animateTo(1);
      } else if (e.deltaY < -10) {
        animateTo(-1);
      }
    },
    [animateTo, isAnimating],
  );

  return (
    <div onWheel={onWheel} ref={containerRef} className="relative w-full h-screen">
      <AdCard />
      <div className="absolute inset-0 bg-black/60" />
      <img
        src={backroundImage}
        alt="gift background"
        className="absolute inset-0 w-full h-full object-cover z-[-10] pointer-events-none"
      />
      <div className="absolute inset-0 z-[-11] top-0 left-0 pointer-events-none bg-gradient-to-b from-emerald-900 via-emerald-900/40 to-emerald-900/70" />

      {!showFinalized &&
        pages.map((p, i) => (
          <div
            key={p.key}
            ref={(el) => (pagesRef.current[i] = el)}
            className="absolute inset-0"
            style={{ visibility: i === index ? "visible" : "hidden" }}
          >
            {p.element}
          </div>
        ))}
      {!showFinalized && (
        <EdgeControls
          onPrev={() => animateTo(-1)}
          onNext={() => animateTo(1)}
          canGoPrev={index > 0}
          canGoNext={true} // Always allow next since last page shows Finalized
        />
      )}

      {showFinalized && (
        <div
          style={{ backgroundImage: `url${img}`, backgroundPosition: "cover" }}
          data-finalized
          className="absolute  top-0 w-full h-full z-[99999999]"
        >
          <Finalized onBegin={() => setShowFinalized(false)} />
        </div>
      )}
    </div>
  );
};

export default Journey;
