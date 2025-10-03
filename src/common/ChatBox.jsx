import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Hologram from "./Hologram/Hologram";
import { ArrowLeft, ArrowRight } from "lucide-react";
const ChatBox = ({ message, onPrev, onNext, disablePrev = false, disableNext = false }) => {
  const messageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (!messageRef.current || !textRef.current) return;

    textRef.current.innerHTML = "";

    const tokens = message.match(/"[^"]+"|\S+|\s+/g) || [];
    const letterSpans = [];

    tokens.forEach((token) => {
      const isSpace = /^\s+$/.test(token);
      const isQuoted = token.startsWith('"') && token.endsWith('"') && token.length >= 2;

      if (isSpace) {
        const span = document.createElement("span");
        span.innerHTML = token.replace(/ /g, "&nbsp;");
        span.style.opacity = "1";
        textRef.current.appendChild(span);
        return;
      }

      const wordSpan = document.createElement("span");
      wordSpan.style.display = "inline-block";
      wordSpan.style.color = isQuoted ? "white" : "#34d399";

      const letters = (isQuoted ? token.slice(1, -1) : token).split("");
      letters.forEach((ch) => {
        const letter = document.createElement("span");
        letter.textContent = ch;
        letter.style.opacity = "0.5"; // start at 0.5
        letter.style.display = "inline-block";
        letter.style.willChange = "opacity, transform";
        wordSpan.appendChild(letter);
        letterSpans.push(letter);
      });

      if (isQuoted) {
        const openQ = document.createElement("span");
        openQ.textContent = '"';
        openQ.style.opacity = "1";
        openQ.style.color = "white";
        const closeQ = document.createElement("span");
        closeQ.textContent = '"';
        closeQ.style.opacity = "1";
        closeQ.style.color = "white";
        wordSpan.insertBefore(openQ, wordSpan.firstChild);
        wordSpan.appendChild(closeQ);
      }

      textRef.current.appendChild(wordSpan);
    });

    gsap.set(letterSpans, {
      opacity: 0.5,
      y: 0,
    });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(letterSpans, {
      opacity: 1,
      duration: 0.04,
      stagger: {
        amount: 1.2,
        from: 0,
      },
    });

    return () => tl.kill();
  }, [message]);

  return (
    <>
      <div className="flex relative md:flex   flex-row w-[100%] md:w-[550px]  items-start gap-4 ">
        <div className="absolute hidden md:flex h-[300px] mb-20 justify-between flex  flex-col left-0 top-1/2 -translate-y-1/2 ">
          <Hologram />
          <div className="flex mb-10 flex-col pl-4 items-center justify-center gap-0">
            <div className="marcellus-regular  text-center text-2xl uppercase tracking-widest text-white/90">
              Wisdom
            </div>
            <div className="marcellus-regular  text-center text-2xl uppercase tracking-widest text-white/90">
              Guide
            </div>
          </div>
        </div>
        <div
          ref={messageRef}
          className="md:relative absolute bottom-0 left-0   bg-gradient-to-r from-emerald-200/0 via-emerald-900/10 to-emerald-900/30 md:ml-44 mt-10 md:w-[500px] h-[250px] w-[330px]  pl-28 pr-4"
          style={{
            clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)",
            borderLeft: "none",
            borderRight: "1px solid white",
            borderTop: "1px solid",
            borderBottom: "1px solid",
            borderImageSource: "linear-gradient(to right, rgba(255,255,255,0.1), white)",
            borderImageSlice: 1,

            borderBottomRightRadius: "10px",
          }}
        >
          <div
            ref={textRef}
            className=" w-full z-[999999999999] pl-2 roboto absolute right-0 top-6 pr-8 text-lg leading-relaxed whitespace-pre-wrap"
          />

          <div className="mt-4 absolute bottom-5 right-4 flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onPrev}
                disabled={disablePrev}
                className="relative cursor-pointer w-10 h-10 text-emerald-200 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="absolute inset-0 octagon bg-white ring-1 z-50 ring-emerald-900 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
                <span className="relative z-10 flex items-center justify-center">
                  <ArrowLeft />
                </span>
              </button>
              <button
                onClick={onNext}
                disabled={disableNext}
                className="relative cursor-pointer w-10 h-10 text-emerald-200 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="absolute inset-0 octagon bg-white ring-1 ring-emerald-900 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
                <span className="relative z-10 flex items-center justify-center">
                  <ArrowRight />
                </span>
              </button>
            </div>
          </div>
          <div
            className="pointer-events-none absolute"
            style={{
              left: "-140px",
              top: "30%",
              width: "240px",
              height: "120px",
              transform: "skewX(-12deg) rotate(-6deg)",
              background:
                "radial-gradient(80% 60% at 100% 50%, rgba(16,185,129,0.45) 0%, rgba(16,185,129,0.2) 40%, rgba(16,185,129,0.0) 70%)",
              filter: "blur(14px)",
              opacity: 0.8,
            }}
          />
        </div>
      </div>
    </>
  );
};

export default ChatBox;
