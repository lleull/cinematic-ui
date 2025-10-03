import { useCallback, useMemo,  useState } from "react";
import ChatBox from "../../common/ChatBox";
import TitleLogo from "../../common/Logo";
import Tutorial from "../tutorial/Tutorial";
import { EffectLine } from "../../common/lines/effectLine";
import backgroundImage from "./../../assets/pexels1.jpg";
import TextWrapper from "../../common/TextWrapper";
const WisdomGuideOverlay = ({ onFinished, onBegin }) => {
  const steps = useMemo(
    () => [
      'you have entered the "Hall of zero limit".. Great things lie ahead of all who open themselves to finding their gift',
      'This is an ever changing space for "Creativity and growth". Here, you will find "new insight and tools" to help inspire, you. After all inspiratio is the water every gift need to grow',
    ],
    [],
  );
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  const handlePrev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const handleNext = useCallback(() => {
    setIndex((i) => {
      if (i < steps.length - 1) return i + 1;
      // final step → small flourish then notify finished
      setDone(true);
      setTimeout(() => onFinished && onFinished(), 700);
      return i;
    });
  }, [steps.length, onFinished]);

  if (done) {
    return (
      <div className="relative w-full h-screen bg-black text-white">
        <div className="absolute inset-0 animate-fadeIn" />
        <Tutorial onBegin={onBegin} />
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
      }}
      className="relative w-full h-screen bg-black text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-black/60" />
      <TitleLogo />

      {/* Video moved to EmptyStage background */}

      <div className="absolute left-0 md:left-6 md:right-[70%] bottom-6 z-10">
        <ChatBox
          message={steps[index]}
          onPrev={handlePrev}
          onNext={handleNext}
          disablePrev={index === 0}
          disableNext={false}
        />
      </div>

      <div className="absolute hidden md:flex shadow-md drop-shadow-[0_0_15px_rgba(16,185,129,1)] bottom-10 left-1/2 flex flex-col items-center -translate-x-1/2 z-10">
        <TextWrapper title="THE HALL OF" subTitle="ZERO LIMITS" desc="WELCOME" />
      </div>
    </div>
  );
};

export default WisdomGuideOverlay;
