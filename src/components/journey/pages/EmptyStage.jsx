import AdCard from "../../../common/AdCard";
import TextWrapper from "../../../common/TextWrapper";
import originVideo from "../../../assets/videos/bg.mp4";

const EmptyStage = () => {
  return (
    <div className="relative w-full h-screen text-white overflow-hidden">
      {/* Background video */}
      <video
        src={originVideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{
          objectPosition: "100% 30%", // X% Y% - adjust to focus the part of the video you want
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 z-[-10]" />

      {/* Foreground content above video */}
      <div className="absolute bottom-10 left-0 right-0 text-center z-20">
        <TextWrapper title="THE HALL OF" subTitle="ZERO LIMITS" desc="WELCOME" />
      </div>
    </div>
  );
};

export default EmptyStage;
