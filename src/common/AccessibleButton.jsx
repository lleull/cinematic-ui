import shapebg from "./../assets/figma/shape.png";

const AccessibleButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative inline-flex items-center gap-2 px-5 py-2 text-sm md:text-base font-semibold tracking-wide text-white transition-colors hover:text-white/90"
    >
      <img
        src={shapebg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover rounded-[8px] z-0"
      />

      <span className="absolute inset-0 bg-black/80 rounded-[8px] z-0" />

      <span className="relative z-10 flex items-center gap-2">
        Enter
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path
            d="M8 5l8 7-8 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="absolute inset-0 rounded-[8px] ring-2 ring-emerald-500/80 pointer-events-none z-0" />
    </button>
  );
};

export default AccessibleButton;
