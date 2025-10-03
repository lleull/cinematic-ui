import React from "react";

export const EffectLine = () => {
  return (
    <div className="w-10 mt-5 h-10 flex flex-col items-center justify-center relative">
      <div className="w-[16px] h-[1px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
      <div className="w-[1px] h-[15px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
      <div className="w-[1px] mt-5 h-[7px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
    </div>
  );
};

export const EffectLineStraight = () => {
  return (
    <div className="w-10 h-10 flex flex- items-center justify-center relative">
      <div className="w-[10px]  h-[1px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
      <div className="w-[1px] ml-5  h-[15px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
      <div className="w-[5px] h-[1px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
    </div>
  );
};

export const EffectLineStraightReverse = () => {
  return (
    <div className="w-10 h-10 flex flex- items-center justify-center relative">
      <div className="w-[5px] h-[1px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
      <div className="w-[10px]  h-[1px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
      <div className="w-[1px] ml-5  h-[15px] bg-white drop-shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
    </div>
  );
};
