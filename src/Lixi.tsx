import { useNavigate } from "react-router-dom";
import { useState } from "react";
import confetti from "canvas-confetti";
import bg from "./assets/gieoque-mb.png";
import lixiIcon from "./assets/bao.png";

// Import đầy đủ 10 loại tiền của bạn
import tien500 from "./assets/500d.jpg";
import tien1k from "./assets/1.jpeg";
import tien2k from "./assets/2jpeg.jpeg";
import tien5k from "./assets/5.jpg";
import tien10k from "./assets/10.jpg";
import tien20k from "./assets/20.jpg";
import tien50k from "./assets/50.jpg";
import tien100k from "./assets/100.jpg";
import tien200k from "./assets/200.jpg";
import tien500k from "./assets/500.jpg";

// Nhóm 1: Tiền nhỏ (70% tỉ lệ xuất hiện)
const NHOM_NHO = [
    { img: tien500, value: "500đ", wish: "Nhỏ nhưng có võ – Lộc khởi đầu may mắn!" },
    { img: tien1k, value: "1.000đ", wish: "Khởi đầu suôn sẻ – Mọi điều hanh thông!" },
    { img: tien2k, value: "2.000đ", wish: "Song hỷ lâm môn – May mắn nhân đôi!" },
    { img: tien5k, value: "5.000đ", wish: "Ngũ phúc đầy nhà – Bình an tài lộc!" },
    { img: tien10k, value: "10.000đ", wish: "Vạn sự như ý – Tỷ sự như mơ!" },
    { img: tien20k, value: "20.000đ", wish: "Sức khỏe dồi dào – Vạn điều may mắn!" },
];

// Nhóm 2: Tiền to (30% tỉ lệ xuất hiện)
const NHOM_TO = [
    { img: tien50k, value: "50.000đ", wish: "Tiền vào như nước – Lộc đến quanh năm!" },
    { img: tien100k, value: "100.000đ", wish: "Học hành tấn tới – Sự nghiệp thăng hoa!" },
    { img: tien200k, value: "200.000đ", wish: "Công thành danh toại – Hạnh phúc bền lâu!" },
    { img: tien500k, value: "500.000đ", wish: "Đại cát đại lợi – Phú quý an khang!" },
];

type Reward = { img: string; value: string; wish: string };

export default function Lixi() {
    const navigate = useNavigate();
    const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
    const [showReward, setShowReward] = useState(false);
    const [lastRewardValue, setLastRewardValue] = useState("");

    const handleOpenLixi = () => {
        // Reset modal trước khi chọn cái mới
        setShowReward(false);

        setTimeout(() => {
            const tile = Math.floor(Math.random() * 100) + 1;
            const pool = tile <= 70 ? NHOM_NHO : NHOM_TO;

            let randomReward: Reward;
            // Logic chống trùng lặp với lần bấm trước
            do {
                randomReward = pool[Math.floor(Math.random() * pool.length)];
            } while (randomReward.value === lastRewardValue);

            setLastRewardValue(randomReward.value);
            setSelectedReward(randomReward);
            setShowReward(true);

            // Hiệu ứng pháo hoa (giảm nhẹ cho mobile để đỡ lag)
            const isSmallScreen = typeof window !== "undefined" && window.innerWidth < 480;
            confetti({
                particleCount: tile > 70 ? (isSmallScreen ? 170 : 250) : (isSmallScreen ? 90 : 120),
                spread: 80,
                origin: { y: 0.6 },
                colors: ["#ff0000", "#ffd700", "#ffffff"],
            });
        }, 80);
    };

    return (
        <div className="relative min-h-screen overflow-hidden font-['Mali'] bg-[#fdf2e9]">
            <img
                src={bg}
                alt="BG"
                className="absolute inset-0 h-full w-full object-cover brightness-90"
            />

            {/* Nút Quay lại: fixed để không che + an toàn hơn notch */}
            <button
                onClick={() => navigate("/")}
                className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 flex items-center gap-1 px-4 py-2 bg-[#4a6fa5]/90 text-white text-sm rounded-full shadow-lg hover:bg-[#3b5984] cursor-pointer transition-all active:scale-95"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-4 h-4"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
                Trang chủ
            </button>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center pt-16 sm:pt-12">
                <h2
                    className="text-[28px] sm:text-[34px] md:text-[46px] font-bold text-[#8b0000] drop-shadow-lg mb-6 sm:mb-10 text-center uppercase tracking-widest px-3"
                    style={{ fontFamily: "'Patrick Hand', cursive" }}
                >
                    Chọn Lì Xì May Mắn
                </h2>

                {/* Grid 8 bao lì xì */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 sm:gap-x-6 md:gap-x-10 gap-y-8 sm:gap-y-12 px-3 sm:px-6 max-w-6xl mx-auto w-full">
                    {Array(8)
                        .fill(null)
                        .map((_, index) => (
                            <div
                                key={index}
                                className="group relative flex flex-col items-center animate-float"
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                {/* Card: dùng w-full + max-w + aspect để không vỡ 320px */}
                                <div
                                    className="
    bg-white p-1 rounded-2xl shadow-xl border border-yellow-100 overflow-hidden
    w-full
    max-w-[80px] sm:max-w-[130px] md:max-w-[150px]
    aspect-[3/5]
    cursor-pointer
    transition-all duration-300
    active:scale-95
    md:hover:scale-105 md:hover:-rotate-1 md:hover:shadow-yellow-400/50
  "

                                    onClick={handleOpenLixi}
                                >
                                    <img src={lixiIcon} alt="Bao Lì Xì" className="w-full h-full object-cover" />
                                </div>

                                <div className="mt-3 sm:mt-4 w-16 sm:w-20 h-2 bg-black/10 rounded-[100%] blur-md group-hover:bg-black/20"></div>
                            </div>
                        ))}
                </div>
            </div>

            {/* MODAL HIỂN THỊ ẢNH TIỀN THẬT */}
            {showReward && selectedReward && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">

                    <div className="bg-[#fffdf5] border-[5px] border-[#d4af37] rounded-[32px] sm:rounded-[40px] p-5 sm:p-8 max-w-sm w-full text-center relative shadow-[0_0_60px_rgba(212,175,55,0.4)] animate-in zoom-in duration-300 max-h-[85vh] overflow-auto">
                        {/* Nút đóng modal (nằm trong khung) */}
                        <button
                            onClick={() => setShowReward(false)}
                            aria-label="Đóng"
                            className="
    absolute top-4 right-4
    w-9 h-9
    flex items-center justify-center
    rounded-full
    text-red-700
    bg-white
    shadow
    hover:bg-gray-100
    active:scale-95
    transition
    cursor-pointer
  "
                        >
                            ×
                        </button>

                        {/* Hào quang */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-80 sm:h-80 bg-yellow-400/20 blur-[110px] -z-10 animate-pulse"></div>

                        <h3 className="text-lg sm:text-xl font-bold text-red-700 uppercase tracking-tighter mb-1">
                            Chúc Mừng Năm Mới!
                        </h3>
                        <p className="text-gray-500 text-sm mb-5 sm:mb-6 italic">
                            Lộc xuân của bạn đã lộ diện:
                        </p>

                        {/* Ảnh tiền */}
                        <div className="relative mb-5 sm:mb-6 transform rotate-2 md:hover:rotate-0 transition-all duration-500">
                            <img
                                src={selectedReward.img}
                                alt={selectedReward.value}
                                className="w-full h-auto rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-gray-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none"></div>
                        </div>

                        <p className="text-2xl font-black text-[#8b0000] mb-2 drop-shadow-sm">
                            {selectedReward.value}
                        </p>

                        <p className="text-base sm:text-lg font-medium text-gray-800 leading-tight italic font-handwriting-sub px-2">
                            "{selectedReward.wish}"
                        </p>

                        <button
                            onClick={() => setShowReward(false)}
                            className="mt-6 sm:mt-8 w-full py-3.5 sm:py-4 bg-gradient-to-b from-red-600 to-red-800 text-white font-black rounded-full shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                        >
                            NHẬN LỘC TIẾP
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
