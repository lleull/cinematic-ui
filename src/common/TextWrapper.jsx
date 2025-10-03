import React from "react";
import { EffectLine } from "./lines/effectLine";

const TextWrapper = ({ title, desc, subTitle }) => {
  return (
    <div className="relative  px-8">

      <div className="relative flex flex-col items-center text-[#E8DCC8] tracking-[0.3em] text-center">
        <div className="flex items-center justify-center gap-8 mb-4">
          <div className="w-2 h-2 rotate-45 border border-[#7CAA6D]"></div>
          <div className="flex flex-col ">
            <h2 className="text-2xl  font-serif m-0 p-0 uppercase leading-tight text-shadow-emerald-strong">{title}</h2>
            <h2 className="text-2xl  font-serif m-0 p-0 uppercase leading-tight text-shadow-emerald-strong">{subTitle}</h2>
          </div>
          <div className="w-2 h-2 rotate-45 border border-[#7CAA6D]"></div>
        </div>

        <h3 className="md:text-sm uppercase  mt-2 text-[#C8B89A] text-shadow-emerald-strong">
          {desc}
        </h3>

        <EffectLine />
      </div>
    </div>
  );
};

export default TextWrapper;
