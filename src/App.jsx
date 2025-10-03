import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import LogoWrapper from "./common/LogoWrapper";
import "./App.css";
import Homepage from "./components/homepage/Homepage";
import WisdomGuideOverlay from "./components/wisdom/WisdomGuideOverlay";
import OriginStories from "./components/origin/OriginStories";
import Journey from "./components/journey/Journey";
import AdCard from "./common/AdCard";
import TitleLogo from "./common/Logo";

function App() {
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showHomepage, setShowHomepage] = useState(false);
  const [showWisdom, setShowWisdom] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showOrigin, setShowOrigin] = useState(false);
  const logoWrapperRef = useRef(null);
  const homepageRef = useRef(null);
  const wisdomRef = useRef(null);
  const originRef = useRef(null);

  // Simulate loading progress
  useEffect(() => {
    if (!initialLoading) return;

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 30); // Adjust timing as needed

    return () => clearInterval(interval);
  }, [initialLoading]);

  useEffect(() => {
    if (loadingProgress === 100) {
      const timer = setTimeout(() => {
        // Reveal homepage immediately underneath, then slide the loader down
        setShowHomepage(true);
        gsap.to(logoWrapperRef.current, {
          duration: 2,
          y: "110%",
          ease: "power3.inOut",
          padding: 0,
          margin: 0,
          onComplete: () => {
            setInitialLoading(false);
            // setTimeout(() => setShowWisdom(true));
          },
        });
      }, 10);

      return () => clearTimeout(timer);
    }
  }, [loadingProgress]);

  return (
    <div className="w-full h-screen">
      {initialLoading && (
        <div className="fixed inset-0 z-[99999]" ref={logoWrapperRef}>
          <LogoWrapper
            loadingProgress={loadingProgress}
            onLoadingComplete={() => setLoadingProgress(100)}
          />
        </div>
      )}

      <div className="w-full h-screen">
        <div className="relative">
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              zIndex: 0,
            }}
          />

          {showHomepage && (
            <div className="w-full h-screen relative overflow-hidden">
              <div
                ref={homepageRef}
                className="absolute inset-0 z-10 flex items-center justify-center bg-black"
              >
                <Homepage
                  onEnter={() => {
                    if (isTransitioning) return;
                    localStorage.setItem("enterHasVisited", "true");
                    setIsTransitioning(true);
                    // After diamond completes, show wisdom and remove homepage immediately
                    setShowWisdom(true);
                    setShowHomepage(false);
                    requestAnimationFrame(() => {
                      if (wisdomRef.current) {
                        gsap.set(wisdomRef.current, { autoAlpha: 1, clearProps: "filter,scale" });
                      }
                      setIsTransitioning(false);
                      setShowHomepage(false);
                    });
                  }}
                />
              </div>

              <AdCard />
            </div>
          )}
          {showWisdom && (
            <div ref={wisdomRef} className="absolute inset-0 z-[99999]">
              <WisdomGuideOverlay
                onBegin={() => {
                  if (isTransitioning) return;
                  setIsTransitioning(true);
                  setShowOrigin(true);
                  requestAnimationFrame(() => {
                    if (originRef.current) {
                      gsap.set(originRef.current, {
                        autoAlpha: 0,
                        yPercent: 6,
                        scale: 0.99,
                        filter: "blur(2px)",
                      });
                    }
                    const tl = gsap.timeline({
                      defaults: { ease: "power3.inOut" },
                      onComplete: () => {
                        setShowWisdom(true);
                        setIsTransitioning(true);
                      },
                    });
                    tl.to(wisdomRef.current, { duration: 0.7, autoAlpha: 0, scale: 1.02 }, 0).to(
                      originRef.current,
                      { duration: 0.9, autoAlpha: 1, yPercent: 0, scale: 1, filter: "blur(0px)" },
                      0.1,
                    );
                  });
                }}
              />
            </div>
          )}
        </div>

        {showOrigin && (
          <div ref={originRef} className="absolute inset-0 z-[9999]">
            <TitleLogo />
            <Journey />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
