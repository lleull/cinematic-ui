import React from "react";
import bgImage from "../../assets/pexels2.jpg";

const QuizModal = ({ onBeginQuiz }) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto px-4">
      <div
        className="fixed inset-0 -z-10 animate-slideDownIn"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-emerald-900/60 via-black/60 to-black/85" />
      <div
        className="relative bg-gradient-to-b from-emerald-200/20 via-emerald-500/50 to-emerald-900/50 border border-[#2a4a2a]/40 p-12"
        style={{
          clipPath:
            "polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)",
        }}
      >
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,#1a1a1a_0%,transparent_100%)]"></div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-[#7CAA6D] rounded-full"></div>
                <div className="w-1 h-1 bg-[#7CAA6D] rounded-full"></div>
                <div className="w-1 h-1 bg-[#7CAA6D] rounded-full"></div>
                <div className="w-1 h-1 bg-[#7CAA6D] rounded-full"></div>
              </div>
              <h1 className="text-5xl md:text-6xl font-serif text-white tracking-wider relative">
                <span className="relative inline-block">
                  FIND
                  <span className="absolute inset-0 blur-xl bg-[#7CAA6D] opacity-60"></span>
                </span>
              </h1>
              <div className="w-2 h-2 bg-[#7CAA6D] rounded-full"></div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <h1 className="text-5xl md:text-6xl font-serif text-white tracking-wider">
                YOUR GIFT
              </h1>
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-16 h-[1px] bg-[#7CAA6D]"></div>
              <div className="w-1 h-1 bg-[#7CAA6D] rounded-full"></div>
              <div className="w-16 h-[1px] bg-[#7CAA6D]"></div>
            </div>
          </div>

          <p className="text-[#C8C8C8] text-sm md:text-base leading-relaxed mb-8 max-w-lg font-light">
            Let's put the insight, learning, and inspiration you've found here in the Hall of Zero
            Limits to work. To see what purpose may be calling, answer the following questions about
            your passions and preferences. Each has only two answers, so simply choose the answer
            that best applies to you. Go forth; the key to discovering your gift awaits.
          </p>

          <button
            onClick={onBeginQuiz}
            className="relative group mb-8"
            style={{
              clipPath:
                "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
            }}
          >
            <div className="bg-transparent border-2 border-[#7CAA6D] px-8 py-4 flex items-center gap-3 group-hover:bg-[#7CAA6D]/10 transition-all duration-300">
              <span className="text-white text-sm tracking-[0.3em] font-semibold">BEGIN QUIZ</span>
              <svg
                className="w-5 h-5 text-[#7CAA6D] group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                strokeWidth="2"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-white/60"></div>
              <span className="text-white text-xs tracking-[0.3em] font-semibold">
                OR KEEP EXPLORING FIRST
              </span>
              <div className="w-12 h-[1px] bg-white/60"></div>
            </div>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-[#7CAA6D]/20"></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-[#7CAA6D]/20"></div>
      </div>
    </div>
  );
};

export default QuizModal;
