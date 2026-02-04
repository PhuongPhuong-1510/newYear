import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Countdown from "./components/Countdown";
import bg from "./assets/27.png";
import firecracker2 from "./assets/2.png";
import firecracker1 from "./assets/1.png";
import firecracker3 from "./assets/3.png";
import { useMusic } from "./components/MusicProvider";

// ✅ ICONS
import iconFirework from "./assets/phaohoa.png";
import iconLixi from "./assets/lixi.png";
import iconBoique from "./assets/gieoque.png";

const TET_TARGET = new Date("2026-02-17T00:00:00+07:00");

function calcCountdown(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const total = Math.floor(diff / 1000);

  return {
    days: Math.floor(total / (3600 * 24)),
    hours: Math.floor((total % (3600 * 24)) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export default function App() {
  const [time, setTime] = useState(calcCountdown(TET_TARGET));
  const navigate = useNavigate();
  
  const { toggle, isPlaying } = useMusic();

  useEffect(() => {
  const t = setInterval(() => setTime(calcCountdown(TET_TARGET)), 1000);
  return () => clearInterval(t);
}, []);


  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* background */}
      <img
        src={bg}
        alt="Tet background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* 3 lanes: chạy lên xuống */}
      <div className="fixed inset-0 z-30 pointer-events-none">
        <img src={firecracker1} alt="" className="lane lane-1 w-20 sm:w-28 lg:w-36 h-auto" />
        <img src={firecracker2} alt="" className="lane lane-2 w-20 sm:w-28 lg:w-36 h-auto" />
        <img src={firecracker3} alt="" className="lane lane-3 w-20 sm:w-28 lg:w-36 h-auto" />
      </div>

      {/* TOP MENU */}
      {/* TOP MENU */}
      <div className="fixed top-0 right-0 z-30 w-full">
        <div className="w-full px-3 sm:px-6 lg:px-16 py-3 bg-transparent border-b border-black/[0.12]">
          {/* Wrapper chia 2 nửa */}
          <div className="flex w-full">

            {/* NỬA BÊN TRÁI – để trống */}
            <div className="w-1/2" />

            {/* NỬA BÊN PHẢI – chứa menu */}
            <div className="w-1/2">
              {/* Mobile: grid 3 cột | Desktop: flex ngang */}
              <div className="grid grid-cols-3 gap-2 sm:flex sm:justify-end sm:gap-6">

                {/* Pháo hoa */}
                <button
                  onClick={() => navigate("/phaohoa")}
                  className="
              flex flex-col items-center justify-center
              sm:flex-row
              gap-1 sm:gap-3
              text-[#8B0000] font-bold
              hover:opacity-70 transition
              py-2 sm:py-0
              rounded-xl
            "
                >
                  <img
                    src={iconFirework}
                    alt="Pháo hoa"
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  />
                  <span className="text-xs sm:text-[20px] leading-none text-center">
                    Pháo hoa
                  </span>
                </button>

                {/* Lì xì */}
                <button
                  onClick={() => navigate("/lixi")}
                  className="
              flex flex-col items-center justify-center
              sm:flex-row
              gap-1 sm:gap-3
              text-[#8B0000] font-bold
              hover:opacity-70 transition
              py-2 sm:py-0
              rounded-xl
            "
                >
                  <img
                    src={iconLixi}
                    alt="Lì xì"
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  />
                  <span className="text-xs sm:text-[20px] leading-none text-center">
                    Lì xì
                  </span>
                </button>

                {/* Bói quẻ */}
                <button
                  onClick={() => navigate("/boique")}
                  className="
              flex flex-col items-center justify-center
              sm:flex-row
              gap-1 sm:gap-3
              text-[#8B0000] font-bold
              hover:opacity-70 transition
              py-2 sm:py-0
              rounded-xl
            "
                >
                  <img
                    src={iconBoique}
                    alt="Bói quẻ"
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  />
                  <span className="text-xs sm:text-[20px] leading-none text-center">
                    Bói quẻ
                  </span>
                </button>

              </div>
            </div>
          </div>
        </div>
      </div>


      {/* COUNTDOWN */}
      <div className="relative z-10 flex justify-center pt-28 sm:pt-40 lg:pt-48 px-4">
        <div
          className="
            relative
            mt-6 sm:mt-8
            translate-x-0 lg:translate-x-8
            w-full max-w-md
            rounded-2xl
            px-5 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-10
            bg-white/[0.12]
            border border-black/[0.06]
            shadow-[0_8px_24px_rgba(0,0,0,0.08)]
            overflow-hidden
          "
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.18] to-transparent" />
          <div className="relative">
            <Countdown {...time} />
          </div>
        </div>
      </div>

      {/* Music button */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
  <button
    onClick={(e) => {
      e.stopPropagation();
      toggle();
    }}
    className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/40 shadow-lg hover:scale-110 transition cursor-pointer"
  >
    <span className="text-2xl">{isPlaying ? "🎵" : "🔇"}</span>
  </button>
</div>

    </div>
  );
}
