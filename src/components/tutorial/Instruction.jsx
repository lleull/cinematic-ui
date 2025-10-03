import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowBigDown, ArrowRight } from "lucide-react";

const InstructionFrame = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    gsap.set(el, { autoAlpha: 0, yPercent: 6, scale: 0.985, filter: "blur(3px)" });
    gsap.to(el, {
      duration: 0.8,
      autoAlpha: 1,
      yPercent: 0,
      scale: 1,
      filter: "blur(0px)",
      ease: "power3.out",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "90%",
        maxWidth: "1024px",
        margin: "0 auto",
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
            inset: "0",
            pointerEvents: "none",
            clipPath:
              "polygon(0 40px, 40px 0, calc(100% - 40px) 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 40px) 100%, 40px 100%, 0 calc(100% - 40px))",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            boxShadow: "0 0 20px rgba(16, 185, 129, 0.6), inset 0 0 20px rgba(16, 185, 129, 0.2)",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "40px",
            alignItems: "center",
            position: "relative",
            zIndex: "10",
            width: "100%",
          }}
          className="instruction-grid"
        >
          <InstructionItem
            icon={
              <svg width="30" height="30" viewBox="0 0 24 24">
                <rect
                  x="7"
                  y="3"
                  width="10"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <line x1="12" y1="3" x2="12" y2="11" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
            text="Scroll up and down to explore the Hall"
          />
          <InstructionItem
            icon={
              <svg width="30" height="30" viewBox="0 0 24 24">
                <path
                  d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
            text="Tap on this icon to watch the content"
          />
          <InstructionItem
            icon={
            <ArrowRight/>
            }
            text="Play with the arrows to navigate the experience"
          />
        </div>
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .instruction-grid {
              grid-template-columns: 1fr;
              gap: 20px;
            }
            .instruction-item p {
              font-size: 14px !important;
              max-width: 150px !important;
            }
            .hexagon-icon {
              width: 90px !important;
              height: 90px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

const InstructionItem = ({ icon, text }) => (
  <div
    className="instruction-item"
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      gap: "16px",
    }}
  >
    <HexagonIcon>{icon}</HexagonIcon>
    <p
      style={{
        fontSize: "19px",
        maxWidth: "200px",
        color: "rgba(167, 243, 208, 0.9)",
        textShadow: "0 1px 0 rgba(0, 0, 0, 0.6)",
        lineHeight: "1.6",
        margin: "0",
      }}
    >
      {text}
    </p>
  </div>
);

const HexagonIcon = ({ children }) => (
  <div
    className="hexagon-icon"
    style={{
      position: "relative",
      width: "128px",
      height: "128px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: "50",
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
      <div style={{ color: "rgba(16, 185, 129, 1)" }}>{children}</div>
    </div>
  </div>
);

export default InstructionFrame;
