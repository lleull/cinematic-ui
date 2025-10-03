import React, { useState } from "react";
import QuizModal from "../../quiz/QuizModal";
import QuizQuestion from "../../quiz/QuizQuestion";
import QuizResults from "../../quiz/QuizResults";
import { quizQuestions } from "../../quiz/QuizData";
import TextWrapper from "../../../common/TextWrapper";
import GiftImage from "../../../assets/pexels2.jpg";

const FindYourGift = () => {
  const [quizState, setQuizState] = useState("initial"); // initial, modal, quiz, results
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleTakeQuiz = () => {
    setQuizState("modal");
  };

  const handleBeginQuiz = () => {
    setQuizState("quiz");
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleAnswer = (selectedOption) => {
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizState("results");
    }
  };

  const handleGoBack = () => {
    setQuizState("initial");
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  if (quizState === "modal") {
    return (
      <div
        style={{
          backgroundImage: `url(${GiftImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="relative w-full h-screen text-white flex items-center justify-center"
      >
        <QuizModal onBeginQuiz={handleBeginQuiz} />
      </div>
    );
  }

  if (quizState === "quiz") {
    return (
      <div
        style={{
          backgroundImage: `url(${GiftImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="relative w-full min-h-screen text-white flex items-center justify-center py-8"
      >
        <QuizQuestion
          questionData={quizQuestions[currentQuestionIndex]}
          onAnswer={handleAnswer}
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={quizQuestions.length}
        />
      </div>
    );
  }

  if (quizState === "results") {
    return (
      <div
        style={{
          backgroundImage: `url(${GiftImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="relative w-full min-h-screen text-white flex items-center justify-center py-8"
      >
        <QuizResults answers={answers} onGoBack={handleGoBack} />
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen text-white flex items-center justify-center overflow-hidden">
      <img
        src={GiftImage}
        alt="gift background"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-emerald-900/30 via-black/40 to-black/70" />

      <div className="text-center relative z-20">
        <h2 className="marcellus-regular text-3xl tracking-[0.3em] mb-6">FIND YOUR GIFT</h2>
        <button onClick={handleTakeQuiz} className="relative group">
          <span className="absolute -inset-1 rounded-xl bg-emerald-500/30 blur-md" />
          <span className="relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600/60 ring-1 ring-white/20 text-white font-semibold tracking-widest text-xs uppercase">
            Take a quiz
          </span>
        </button>
      </div>
      <div className="absolute bottom-10 left-0 right-0 text-center z-20">
        <TextWrapper title="FIND YOUR" subTitle="GIFT" desc="QUIZ EXPERIENCE" />
      </div>
    </div>
  );
};

export default FindYourGift;
