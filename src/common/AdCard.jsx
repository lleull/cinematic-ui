import React from "react";
import sprite from "./../assets/starter/logo-sprite.png";
import wakanda from "./../assets/starter/wakanda1.png";
const AdCard = () => {
  return (
    <div className="w-[350px] flex flex-row items-center  absolute z-[9999] bottom-0 mb-10 right-2.5 border-white/50 border-[1px]  flex flex-row justify-between">
      <img src={sprite} alt="logo" className="w-15 h-10 p-2 border-r-2 border-white/50" />
      <img src={wakanda} alt="logo" className="w-20 h-9 border-r-2 border-white/50 " />
      <h3 className="text-sm text-white/60 pr-5 text-center h-full">Sprite Zero Sugar | MARVEL</h3>
    </div>
  );
};

export default AdCard;
