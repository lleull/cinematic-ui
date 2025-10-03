import React, { useState } from "react";
import TitleLogo from "../../common/Logo";
import TextWrapper from "../../common/TextWrapper";
import { X, Play } from "lucide-react";

const OctagonPlayButton = ({ onClick, size = "w-20 h-20" }) => {
  return (
    <button onClick={onClick} className={`relative ${size} group cursor-pointer`}>
      <div
        className="absolute inset-0 bg-emerald-500/20 backdrop-blur-sm border-2 border-emerald-400/60 shadow-[0_0_30px_rgba(16,185,129,0.4)]"
        style={{
          clipPath:
            "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
        }}
      ></div>

      <div
        className="absolute inset-3 bg-black/40 border border-emerald-300/80 group-hover:bg-emerald-500/10 transition-all duration-300"
        style={{
          clipPath:
            "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Play className="w-6 h-6 text-emerald-300 fill-emerald-300 ml-1" />
        </div>
      </div>

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-emerald-400/10 blur-xl rounded-full"></div>
    </button>
  );
};

const VideoModal = ({ isOpen, onClose, videoSrc, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl mx-4">
        <button
          onClick={onClose}
          className="absolute top-10 right-10 z-10 p-2 bg-black/50 rounded-full border border-emerald-400/60 text-emerald-300 hover:bg-emerald-500/20 transition-all duration-300"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative bg-black rounded-lg overflow-hidden border border-emerald-400/30 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
          <video src={videoSrc} controls autoPlay className="w-full h-auto max-h-[80vh]" />

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h3 className="text-white text-xl font-semibold">{title}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

const PanelCard = ({ name, role, videoSrc, index }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="relative group">
        <div
          className="relative bg-emerald-900/20 backdrop-blur-[3px] ring-1 ring-emerald-500/40 text-white w-72 md:w-64 h-[350px] rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.25)_inset]"
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% calc(50% - 10px), calc(100% - 10px) 50%, 100% calc(50% + 10px), 100% calc(100% - 20px), calc(100% - 20px) 100%, 20px 100%, 0 calc(100% - 20px), 0 0)",
          }}
        >
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-emerald-400/60" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/60 mt-1" />

          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-12 bg-emerald-400/40" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-12 bg-emerald-400/40" />
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-20 h-1 bg-emerald-300/30" />

          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:100%_3px]" />

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-white/70 rounded-sm" />

          <div className="absolute bottom-16 left-0 right-0 text-center z-10">
            <div className="mb-2 marcellus-regular tracking-[0.25em] text-xl text-white drop-shadow-lg">
              {name}
            </div>
            <div className="text-xs tracking-widest opacity-90 uppercase text-emerald-200">
              {role}
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <OctagonPlayButton onClick={() => setIsModalOpen(true)} size="w-16 h-16" />
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoSrc={videoSrc}
        title={`${name} - ${role}`}
      />
    </>
  );
};

const OriginStories = () => {
  const panelData = [
    {
      name: "HANNAH BECHLER",
      role: "PRODUCTION DESIGNER",
      videoSrc: "/src/assets/videos/origin1.mp4",
    },
    {
      name: "JASMINE ALEXIA",
      role: "STORYBOARD ARTIST",
      videoSrc: "/src/assets/videos/origin2.mp4",
    },
    {
      name: "ALICIA DIAZ",
      role: "SCULPTOR",
      videoSrc: "/src/assets/videos/origin3.mp4",
    },
  ];

  return (
    <div className="relative w-full h-screen text-white">
      <div className="absolute inset-0 top-10 flex items-end justify-center pb-24 gap-8">
        <div className="flex flex-row items-center gap-8 absolute top-24">
          {panelData.map((panel, index) => (
            <PanelCard
              key={index}
              name={panel.name}
              role={panel.role}
              videoSrc={panel.videoSrc}
              index={index}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 text-center">
        <TextWrapper title="Origin" subTitle="STORIES" desc="MORE HELP FIND YOUR GIFT" />
      </div>
    </div>
  );
};

export default OriginStories;
