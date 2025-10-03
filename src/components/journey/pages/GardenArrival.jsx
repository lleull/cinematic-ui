import ChatBox from "../../../common/ChatBox";
import TextWrapper from "../../../common/TextWrapper";
import CharacterCards from "../GardenCards";
import originVideo from "./../../../assets/videos/origin4.mp4";
const GardenArrival = () => {
  return (
    <div className="relative w-full h-screen text-white">
      <video
        src={originVideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-[-10]"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 z-10 " />

      <div className=" h-64 z-[9999] absolute  w-full  px-60">
        <CharacterCards />
      </div>
      <div className="absolute z-40 bottom-0 left-0 right-0 text-center marcellus-regular tracking-[0.3em]">
        <TextWrapper title="INSPIRATION" subTitle="GARDEN" desc="WHERE INGENUITY OVERFLOWS" />
      </div>
    </div>
  );
};

export default GardenArrival;
