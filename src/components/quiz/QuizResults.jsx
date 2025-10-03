import React from "react";
import bgImage from "./../../assets/pexels2.jpg";

const QuizResults = ({ answers, onGoBack }) => {
  // Calculate result based on answers
  const calculateResult = () => {
    const scores = {
      creative: 0,
      analytical: 0,
      social: 0,
      technical: 0,
    };

    answers.forEach((answer) => {
      if (answer.category) {
        scores[answer.category] += answer.rating;
      }
    });

    const maxScore = Math.max(...Object.values(scores));
    const dominantTrait = Object.keys(scores).find((key) => scores[key] === maxScore);

    const results = {
      creative: {
        title: "THE CREATIVE VISIONARY",
        description:
          "You have a natural gift for imagination and artistic expression. Your creative mind sees possibilities where others see limitations.",
        traits: [
          "Innovative thinking",
          "Artistic expression",
          "Problem-solving through creativity",
          "Inspiring others",
        ],
      },
      analytical: {
        title: "THE STRATEGIC THINKER",
        description:
          "Your analytical mind excels at breaking down complex problems and finding logical solutions. You see patterns and connections others miss.",
        traits: ["Logical reasoning", "Data analysis", "Strategic planning", "Critical thinking"],
      },
      social: {
        title: "THE NATURAL CONNECTOR",
        description:
          "You have an innate ability to understand and connect with people. Your gift lies in building relationships and inspiring others.",
        traits: [
          "Empathy and understanding",
          "Communication skills",
          "Leadership abilities",
          "Team building",
        ],
      },
      technical: {
        title: "THE INNOVATIVE BUILDER",
        description:
          "You excel at understanding how things work and creating solutions. Your technical mind can turn ideas into reality.",
        traits: ["Technical expertise", "Problem-solving", "Innovation", "Building and creating"],
      },
    };

    return results[dominantTrait] || results.creative;
  };

  const result = calculateResult();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <div
        className="relative bg-gradient-to-b from-[#1a1a1a] via-[#0d0d0d] to-[#1a1a1a] border border-[#2a4a2a]/40 p-12 mb-8"
        style={{
          clipPath:
            "polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)",
        }}
      >
        <div className="text-center mb-8">
          <p className="text-[#7CAA6D] text-sm tracking-[0.3em] font-semibold mb-4">YOUR GIFT IS</p>
          <h1 className="text-4xl md:text-5xl font-serif text-white tracking-wider mb-6">
            {result.title}
          </h1>

          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-16 h-[1px] bg-[#7CAA6D]"></div>
            <div className="w-1 h-1 bg-[#7CAA6D] rounded-full"></div>
            <div className="w-16 h-[1px] bg-[#7CAA6D]"></div>
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-[#C8C8C8] text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            {result.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {result.traits.map((trait, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-[#1a3a2e]/30 border border-[#2a4a3a] rounded-lg"
            >
              <div className="w-2 h-2 bg-[#7CAA6D] rounded-full"></div>
              <span className="text-white text-sm tracking-wide">{trait}</span>
            </div>
          ))}
        </div>

        <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-[#7CAA6D]/20"></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-[#7CAA6D]/20"></div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onGoBack}
          className="relative group"
          style={{
            clipPath:
              "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
          }}
        >
          <div className="bg-transparent border-2 border-[#7CAA6D] px-8 py-4 flex items-center gap-3 group-hover:bg-[#7CAA6D]/10 transition-all duration-300">
            <svg
              className="w-5 h-5 text-[#7CAA6D] group-hover:-translate-x-1 transition-transform duration-300"
              fill="none"
              strokeWidth="2"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M11 17l-5-5m0 0l5-5m-5 5h12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-white text-sm tracking-[0.3em] font-semibold">GO BACK</span>
          </div>
        </button>

        <button
          onClick={onGoBack}
          className="relative group"
          style={{
            clipPath:
              "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
          }}
        >
          <div className="bg-[#7CAA6D]/20 border-2 border-[#7CAA6D] px-8 py-4 flex items-center gap-3 group-hover:bg-[#7CAA6D]/30 transition-all duration-300">
            <span className="text-white text-sm tracking-[0.3em] font-semibold">
              CONTINUE EXPLORING
            </span>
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
      </div>

      <div className="text-center mt-8">
        <p className="text-[#3a4a3a] text-sm tracking-[0.2em]">HALL OF ZERO LIMITS</p>
        <p className="text-[#3a4a3a] text-xs tracking-[0.3em] mt-1">GIFT DISCOVERY COMPLETE</p>
      </div>
    </div>
  );
};

export default QuizResults;
