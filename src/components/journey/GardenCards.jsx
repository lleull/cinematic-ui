import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const charactersData = [
  {
    quote: "JUST BECAUSE SOMETHING WORKS DOESN'T MEAN IT CAN'T BE IMPROVED.",
    name: "SHURI",
    rating: 5,
    description:
      "Both a problem solver and maker by nature, Shuri is a visionary, illuminator, decoder, explorer, and avant-garde. She's unapologetically bold in her role as a leader across the board - as a master engineer, designer, tech inventor, mathematician, and scientist. Her innovations are of incredible importance to her community. Perhaps when you look at Shuri, you see glimpses of yourself there as well.",
  },
  {
    quote: "I AM LOYAL TO THAT THRONE, NO MATTER WHO SITS ON IT.",
    name: "DORA MILAJE",
    rating: 5,
    description:
      "Much can be gleaned from these elite warriors who provide protection and intel to protect the crown and country. Though known for being physically skilled in battle, their minds are also among their greatest weapons—overcoming and embracing adversity and solving problems as quickly as they arise. Do the Dora's gifts reflect yours?",
  },
  {
    quote: "WITNESS THE STRENGTH OF THE JABARI... FIRST-HAND!",
    name: "M'BAKU",
    rating: 5,
    description:
      "Behold the gifts of a great leader: determination, courage, and passion. M'Baku's superhuman physical agility and strength are particularly impressive when combined with his superior mental agility—strategic, analytical, patient, and tenacious when met with obstacles. Do you think these characteristics would serve you well?",
  },
];

const CharacterCards = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const cards = cardsRef.current;

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 100,
        scale: 0.8,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className="min-h-1/2 z-50 py-50 w-full  px-4 sm:px-6 lg:px-8">
        <div
          ref={containerRef}
          className="w-full hidden mx-auto md:grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {charactersData.map((character, index) => (
            <div
              key={index}
              className="relative h-[340px] bg-gradient-to-b from-emerald-200/20 via-emerald-500/50 to-emerald-900/50  border border-border rounded-lg p-2 flex flex-col items-center text-center overflow-hidden group"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
              }}
            >
              <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-accent"></div>
              <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-accent"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-accent"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-accent"></div>

              <div className="w-16 h-1 bg-accent mb-2"></div>

              <h2 className="text-xl font-bold text-foreground mb-2 leading-tight">
                "{character.quote}"
              </h2>

              <div className="w-16 h-1 bg-accent mb-4"></div>

              <div className="flex gap-1 ">
                {[...Array(character.rating)].map((_, i) => (
                  <span key={i} className="text-accent text-xl">
                    ★
                  </span>
                ))}
              </div>

              <div className="w-3 h-3 rounded-full bg-muted-foreground/30 mb-6"></div>

              <p className="text-muted-foreground text-[11px] leading-relaxed">
                {character.description}
              </p>

              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CharacterCards;
