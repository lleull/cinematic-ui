import { useEffect, useRef, useState } from "react";
import AccessibleButton from "../../common/AccessibleButton";
import HallTitle from "../../common/HallTitle";
import LogoList from "../../common/LogoList";
import backgroundImage from "./../../assets/pexels1.jpg";
import { ArrowBigRight } from "lucide-react";
const Homepage = ({ onEnter }) => {
  const [isAnimatingDiamond, setIsAnimatingDiamond] = useState(false);

  const handleDiamondAnimationComplete = () => {
    onEnter && onEnter();
  };

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
      }}
      className="w-full relative bg-black h-full z-50"
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="flex h-full  flex-col items-center w-full justify-center gap-6">
        <LogoList />
        <HallTitle
          onEnter={isAnimatingDiamond}
          onCover={() => {
            handleDiamondAnimationComplete();
          }}
          onAnimationComplete={() => {}}
        />
        <div className="flex bg-gradient-to-r from-emerald-900/10 via-emerald-500/10 to-emerald-800/30 drop-shadow-[0_0_15px_rgba(16,185,129,1)] flex-col  items-center justify-center mt-8 text-white tracking-[0.3em] text-sm md:text-base lg:text-lg uppercase marcellus-regular">
          <span className="roboto-bold mb-[-9] text-shadow-emerald m-0 p-0">
            EXPLORE NEW PATHS.
          </span>
          <span className="roboto-bold text-shadow-emerald m-0 p-0">FIND YOUR GIFTS.</span>
        </div>
        <button
          onClick={() => {
            setIsAnimatingDiamond(true);
          }}
          className="relative inline-flex items-center gap-2 px-6 py-3 text-sm md:text-base font-semibold tracking-wide text-white transition-all duration-300 hover:text-white group"
          style={{
            clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
          }}
        >
          <span
            className="absolute inset-0 bg-black/90 z-0 transition-all duration-300"
            style={{
              clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
            }}
          />

          <span className="absolute top-0 left-4 right-4 h-0.5 bg-emerald-500/60 z-10 transition-all duration-300 group-hover:bg-emerald-400 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)]" />

          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-emerald-500/60 z-10 transition-all duration-300 group-hover:bg-emerald-400 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)]" />

          <span className="absolute left-0 top-4 bottom-4 w-0.5 bg-emerald-500/60 z-10 transition-all duration-300 group-hover:bg-emerald-400 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)]" />

          <span className="absolute right-0 top-4 bottom-4 w-0.5 bg-emerald-500/60 z-10 transition-all duration-300 group-hover:bg-emerald-400 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)]" />

          <span
            className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-emerald-500/60 z-10 transition-all duration-300 group-hover:border-emerald-400 group-hover:shadow-[0_0_6px_rgba(16,185,129,0.6)]"
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 0% 100%)",
            }}
          />

          <span
            className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-emerald-500/60 z-10 transition-all duration-300 group-hover:border-emerald-400 group-hover:shadow-[0_0_6px_rgba(16,185,129,0.6)]"
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%)",
            }}
          />

          <span
            className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-emerald-500/60 z-10 transition-all duration-300 group-hover:border-emerald-400 group-hover:shadow-[0_0_6px_rgba(16,185,129,0.6)]"
            style={{
              clipPath: "polygon(0% 0%, 0% 100%, 100% 100%)",
            }}
          />

          <span
            className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-emerald-500/60 z-10 transition-all duration-300 group-hover:border-emerald-400 group-hover:shadow-[0_0_6px_rgba(16,185,129,0.6)]"
            style={{
              clipPath: "polygon(100% 0%, 100% 100%, 0% 100%)",
            }}
          />

          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0 blur-sm bg-emerald-500/20"
            style={{
              clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
            }}
          />

          <span className="relative z-20 flex items-center gap-2">
            Enter
            <ArrowBigRight />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Homepage;
