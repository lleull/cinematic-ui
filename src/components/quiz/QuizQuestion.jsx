import React, { useState } from "react";
import bgImage from "./../../assets/pexels2.jpg";
const OptionCard = ({ title, rating, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative group w-full"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        clipPath:
          "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
      }}
    >
      <div
        className={`relative hover:bg-emerald-600/50 bg-gradient-to-br from-[#1a3a2e] via-[#0f2419] to-[#1a3a2e] border transition-all duration-300 h-80 flex flex-col items-center justify-center ${
          isSelected ? "border-[#7CAA6D]" : "border-[#2a4a3a]"
        } group-hover:border-[#7CAA6D] group-hover:shadow-[0_0_30px_rgba(124,170,109,0.3)]`}
      >
        <div className="absolute top-4 left-4 w-1.5 h-1.5 bg-[#7CAA6D] rounded-full"></div>
        <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-[#7CAA6D] rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-[#7CAA6D] rounded-full"></div>
        <div className="absolute bottom-4 right-4 w-1.5 h-1.5 bg-[#7CAA6D] rounded-full"></div>

        <div className="absolute bottom-8 left-8 w-16 h-[2px] bg-[#7CAA6D] -rotate-45 origin-left"></div>

        <div className="absolute top-8 right-8 w-12 h-[2px] bg-[#7CAA6D] -rotate-45 origin-right"></div>

        <div className="flex flex-col items-center justify-center gap-4">
          <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wider">{title}</h3>

          <div className="w-2 h-2 bg-[#7CAA6D] rotate-45"></div>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i < rating ? "bg-[#7CAA6D]" : "bg-[#3a4a3a]"
                }`}
              ></div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-radial from-[#7CAA6D]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </button>
  );
};

const QuizQuestion = ({ questionData, onAnswer, currentQuestion, totalQuestions }) => {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    // Auto-advance after selection with a small delay
    setTimeout(() => {
      onAnswer(option);
    }, 500);
  };

  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        clipPath:
          "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
      }}
      className="w-full relative  max-w-3xl mx-auto px-4 py-12"
    >
      <div className="w-full h-full z-[-90] bg-black/80 absolute top-0 left-0" />
      <div className="text-center mb-12">
        <p className="text-[#7CAA6D] text-sm tracking-[0.3em] font-semibold mb-4">
          QUESTION {currentQuestion} OF {totalQuestions}
        </p>
        <h2 className="text-xl w-full font-serif text-white tracking-wide">{questionData.title}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <OptionCard
          title={questionData.options[0].title}
          rating={questionData.options[0].rating}
          isSelected={selectedOption === questionData.options[0]}
          onClick={() => handleOptionSelect(questionData.options[0])}
        />
        <OptionCard
          title={questionData.options[1].title}
          rating={questionData.options[1].rating}
          isSelected={selectedOption === questionData.options[1]}
          onClick={() => handleOptionSelect(questionData.options[1])}
        />
      </div>

      <div className="text-center">
        <p className="text-[#3a4a3a] text-sm tracking-[0.2em]">HALL OF ZERO LIMITS</p>
        <p className="text-[#3a4a3a] text-xs tracking-[0.3em] mt-1">GIFT QUIZ</p>
      </div>
    </div>
  );
};

export default QuizQuestion;
