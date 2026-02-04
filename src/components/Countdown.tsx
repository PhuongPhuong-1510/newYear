type Props = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function GlassBox({ value }: { value: string }) {
  return (
    <div
      className="
        relative
        w-[28px] h-[45px]           /* Rất nhỏ cho Mobile */
        sm:w-[35px] sm:h-[60px]     /* Tablet */
        md:w-[50px] md:h-[96px]     /* Desktop */
        rounded-lg md:rounded-2xl
        bg-transparent
        border border-black/[0.08]
        flex items-center justify-center
        overflow-hidden
      "
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.12] to-transparent" />
      <span
        className="relative text-[20px] sm:text-[28px] md:text-[44px] leading-none font-extrabold text-[#A00000]"
        style={{ textShadow: "0 1px 3px rgba(0,0,0,0.2)" }}
      >
        {value}
      </span>
    </div>
  );
}

function DigitPair({ value }: { value: number }) {
  const [a, b] = pad2(value).split("");
  return (
    <div className="flex items-center justify-center gap-0.5 md:gap-2">
      <GlassBox value={a} />
      <GlassBox value={b} />
    </div>
  );
}

function Colon() {
  return (
    <div className="flex h-[45px] sm:h-[60px] md:h-[96px] items-center justify-center">
      <span className="text-[18px] sm:text-[30px] md:text-[60px] font-extrabold text-[#A00000] px-0.5 md:px-1">
        :
      </span>
    </div>
  );
}

export default function Countdown({ days, hours, minutes, seconds }: Props) {
  return (
    <div className="w-full flex justify-center p-2">
      {/* flex-nowrap: Ép tất cả nằm trên 1 hàng */}
      <div className="flex flex-nowrap items-end justify-center gap-x-1 sm:gap-x-3 md:gap-x-4">
        
        {/* Cụm Ngày */}
        <div className="flex flex-col items-center gap-1 md:gap-2">
          <span className="text-[10px] sm:text-[14px] md:text-[20px] font-extrabold text-[#8B0000] uppercase">Ngày</span>
          <DigitPair value={days} />
        </div>

        <div className="w-1 md:w-4" /> {/* Khoảng trống thay dấu : sau ngày */}

        {/* Cụm Giờ */}
        <div className="flex flex-col items-center gap-1 md:gap-2">
          <span className="text-[10px] sm:text-[14px] md:text-[20px] font-extrabold text-[#8B0000] uppercase">Giờ</span>
          <div className="flex items-center">
            <DigitPair value={hours} />
            <Colon />
          </div>
        </div>

        {/* Cụm Phút */}
        <div className="flex flex-col items-center gap-1 md:gap-2">
          <span className="text-[10px] sm:text-[14px] md:text-[20px] font-extrabold text-[#8B0000] uppercase">Phút</span>
          <div className="flex items-center">
            <DigitPair value={minutes} />
            <Colon />
          </div>
        </div>

        {/* Cụm Giây */}
        <div className="flex flex-col items-center gap-1 md:gap-2">
          <span className="text-[10px] sm:text-[14px] md:text-[20px] font-extrabold text-[#8B0000] uppercase">Giây</span>
          <DigitPair value={seconds} />
        </div>

      </div>
    </div>
  );
}