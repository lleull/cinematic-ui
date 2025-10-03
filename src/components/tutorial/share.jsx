import React from "react";
import LogoList from "../../common/LogoList";
import HallOfZeroLimits from "../../common/HallOfZeroLimits";
import { Clipboard, Facebook, Twitter } from "lucide-react";

const FinalLetterFrame = () => {
  return (
    <div
      style={{
        position: "relative",
        width: "92%",
        maxWidth: "1024px",
      }}
    >
      <div
        style={{
          position: "relative",
          padding: "32px 40px",
          background: "transparent",
          backdropFilter: "blur(8px)",
          clipPath:
            "polygon(0 40px, 40px 0, calc(100% - 40px) 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 40px) 100%, 40px 100%, 0 calc(100% - 40px))",
          boxShadow: "0 0 40px rgba(16, 185, 129, 0.4) inset, 0 0 60px rgba(16, 185, 129, 0.3)",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "0",
            left: "0",
            width: "128px",
            height: "2px",
            background:
              "linear-gradient(90deg, rgba(16, 185, 129, 0.8) 0%, rgba(16, 185, 129, 0.3) 100%)",
            boxShadow: "0 0 15px rgba(16, 185, 129, 0.8)",
            transform: "translate(40px, 0)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "0",
            right: "0",
            width: "128px",
            height: "2px",
            background:
              "linear-gradient(-90deg, rgba(16, 185, 129, 0.8) 0%, rgba(16, 185, 129, 0.3) 100%)",
            boxShadow: "0 0 15px rgba(16, 185, 129, 0.8)",
            transform: "translate(-40px, 0)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            width: "128px",
            height: "2px",
            background:
              "linear-gradient(90deg, rgba(16, 185, 129, 0.8) 0%, rgba(16, 185, 129, 0.3) 100%)",
            boxShadow: "0 0 15px rgba(16, 185, 129, 0.8)",
            transform: "translate(40px, 0)",
          }}
        />
        <div
          className="flex flex-col items-center gap-8"
          style={{
            position: "absolute",
            bottom: "0",
            right: "0",
            width: "128px",
            height: "2px",
            background:
              "linear-gradient(-90deg, rgba(16, 185, 129, 0.8) 0%, rgba(16, 185, 129, 0.3) 100%)",
            boxShadow: "0 0 15px rgba(16, 185, 129, 0.8)",
            transform: "translate(-40px, 0)",
          }}
        />
        <div className="flex flex-col items-center gap-8">
          <LogoList />
          <HallOfZeroLimits />
          <h3>SHARE THE EXPERIENCE</h3>
          <div className="flex flex-row items-center gap-2">
            <div className=" pr-10 flex items-center gap-3">
              <div className="relative  w-12 h-12 text-emerald-200">
                <span className="absolute inset-0 octagon ring-1 ring-emerald-400/60 bg-emerald-400/5" />
                <span className="relative z-10 flex items-center justify-center"></span>
                <Clipboard className="absolute left-[25%] top-[30%]" />
              </div>
            </div>
            <div className=" pr-10 flex items-center gap-3">
              <div className="relative  w-12 h-12 text-emerald-200">
                <span className="absolute inset-0 octagon ring-1 ring-emerald-400/60 bg-emerald-400/5" />
                <span className="relative z-10 flex items-center justify-center"></span>
                <Facebook className="absolute left-[25%] top-[30%]" />
              </div>
            </div>
            <div className=" pr-10 flex items-center gap-3">
              <div className="relative  w-12 h-12 text-emerald-200">
                <span className="absolute inset-0 octagon ring-1 ring-emerald-400/60 bg-emerald-400/5" />
                <span className="relative z-10 flex items-center justify-center"></span>
                <Twitter className="absolute left-[25%] top-[30%]" />
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            inset: "0",
            pointerEvents: "none",
            clipPath:
              "polygon(0 40px, 40px 0, calc(100% - 40px) 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 40px) 100%, 40px 100%, 0 calc(100% - 40px))",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            boxShadow: "0 0 20px rgba(16, 185, 129, 0.6), inset 0 0 20px rgba(16, 185, 129, 0.2)",
          }}
        />
      </div>
    </div>
  );
};

const HexagonIcon = ({ children }) => {
  return (
    <div
      style={{
        position: "relative",
        width: "128px",
        height: "128px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "0",
          clipPath: "polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)",
          background: "rgba(5, 46, 22, 0.6)",
          border: "2px solid rgba(16, 185, 129, 0.8)",
          boxShadow: "0 0 30px rgba(16, 185, 129, 0.7), inset 0 0 20px rgba(16, 185, 129, 0.3)",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "70%",
          height: "70%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          clipPath: "polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)",
          background: "rgba(0, 0, 0, 0.8)",
          border: "1px solid rgba(16, 185, 129, 0.9)",
          boxShadow: "0 0 20px rgba(16, 185, 129, 0.8), inset 0 0 15px rgba(16, 185, 129, 0.4)",
        }}
      >
        <div
          style={{
            color: "rgba(16, 185, 129, 1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default FinalLetterFrame;
