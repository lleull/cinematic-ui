import React from "react";

const TitleLogo = ({ onClick }) => {
  return (
    <div
      onClick={onClick}
      className="absolute cursor-pointer z-[9999999999999999999] top-4 left-6 z-10"
    >
      <div className=" mb-[-10] w-auto items-center justify-center relative marcellus-regular flex flex-row">
        <span className="text-xl p-0 h-full  mb-5  mr-2 md:text-sm roboto-regular font-bold text-white tracking-wider pt-2">
          THE
        </span>
        <span className="text-2xl p-0  quintessential-regular m-0 gap-3 flex flex-row relative md:text-5xl font-bold tracking-tight text-white drop-shadow-[0_0_20px_rgba(0,255,65,0.6)] leading-none">
          HALL
          <span className=" text-xl roboto-regular m-0 md:text-sm flex  items-end font-bold text-white tracking-wider">
            OF
          </span>
        </span>
      </div>
      <h2 className="text-2xl m-0  p-0 roboto-regular md:text-5xl font-bold tracking-tight text-white drop-shadow-[0_0_20px_rgba(0,255,65,0.6)]">
        ZERO LIMITS
      </h2>
    </div>
  );
};

export default TitleLogo;
