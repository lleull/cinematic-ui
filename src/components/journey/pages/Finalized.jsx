import TitleLogo from "../../../common/Logo";
import InstructionFrame from "../../tutorial/Instruction";
import FinalLetterFrame from "../../tutorial/share";
import img from "./../../../assets/starter/particle.jpg";
const IconOctagon = ({ children }) => (
  <div className="relative w-24 h-24 flex items-center justify-center">
    <div className="absolute inset-0 octagon ring-1 ring-emerald-400/60 bg-emerald-400/5" />
    <div className="absolute inset-2 octagon ring-1 ring-emerald-300/60 bg-emerald-400/5" />
    <div className="relative z-10 text-emerald-200">{children}</div>
  </div>
);

const Finalized = ({ onBegin }) => {
  return (
    <div
      style={{ backgroundImage: `url${img}`, backgroundPosition: "cover" }}
      className="relative flex-col z-[999999] flex items-center w-full h-screen text-white flex items-center justify-center"
    >
      <TitleLogo />
      <div className="text-center mb-6">
        <div className="tracking-[0.35em] text-emerald-300/80 text-xs">A O A N T X Y Z</div>
        <h2 className="marcellus-regular text-2xl md:text-3xl drop-shadow-[0_0_12px_rgba(16,185,129,0.7)]">
          Thank You
        </h2>
      </div>
      <FinalLetterFrame />
      <div className="mt-10 flex items-center justify-center">
        <button className="relative group" onClick={onBegin}>
          <span className="absolute -inset-1 rounded-xl bg-emerald-500/30 blur-md" />
          <span className="relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600/60 ring-1 ring-white/20 text-white font-semibold tracking-widest text-xs uppercase">
            Keep Exploring
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
};

export default Finalized;
