import bg from "./assets/gieoque-mb.png"; // <-- đổi đúng tên nền của bạn
import jar from "./assets/gieoque.png"; // <-- icon ống quẻ của bạn
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Que {
  tieuDe: string;
  noiDung: string;
}

const LICH_QUE: Que[] = [
  {
    tieuDe: "ĐẠI CÁT",
    noiDung:
      "Đại cát đại lợi, vận may đang ở đỉnh cao. Tài lộc hanh thông, công việc thuận buồm xuôi gió, dễ đạt được mục tiêu lớn nếu biết nắm bắt thời cơ.",
  },
  {
    tieuDe: "TRUNG CÁT",
    noiDung:
      "Vận trình ổn định, không quá bùng nổ nhưng bền vững. Công việc tiến triển tốt, gặp được quý nhân giúp đỡ đúng lúc, nên kiên trì theo kế hoạch.",
  },
  {
    tieuDe: "TIỂU CÁT",
    noiDung:
      "Ngày yên bình, ít sóng gió. Phù hợp để nghỉ ngơi, sắp xếp lại suy nghĩ và chuẩn bị năng lượng cho chặng đường tiếp theo.",
  },
  {
    tieuDe: "HỶ SỰ",
    noiDung:
      "Tin vui gõ cửa, có thể liên quan đến gia đình, tình cảm hoặc bạn bè thân thiết. Không khí ấm áp, niềm vui lan tỏa.",
  },
  {
    tieuDe: "PHÚC LỘC",
    noiDung:
      "Phúc khí vượng, tài lộc có dấu hiệu tăng. Dễ nhận thưởng, quà tặng hoặc khoản tiền bất ngờ, nên trân trọng và sử dụng khôn ngoan.",
  },
  {
    tieuDe: "AN KHANG",
    noiDung:
      "Sức khỏe ổn định, tinh thần thư thái. Mọi việc diễn ra nhẹ nhàng, ít áp lực, thích hợp chăm sóc bản thân và người thân.",
  },
  {
    tieuDe: "CÁT KHÍ",
    noiDung:
      "Cát khí bao quanh, năng lượng tích cực dồi dào. Là thời điểm tốt để bắt đầu việc mới, cầu mong điều lành dễ được như ý.",
  },
  {
    tieuDe: "TÀI VƯỢNG",
    noiDung:
      "Tài vận hanh thông, thuận lợi cho đầu tư nhỏ hoặc kinh doanh. Nếu biết tính toán cẩn trọng, dễ thu về lợi nhuận.",
  },
  {
    tieuDe: "BÌNH AN",
    noiDung:
      "Mọi việc ổn định, không có biến động lớn. Phù hợp duy trì hiện trạng, tránh mạo hiểm, lấy an toàn làm trọng.",
  },
  {
    tieuDe: "NHÂN DUYÊN",
    noiDung:
      "Nhân duyên vượng, giao tiếp thuận lợi. Dễ tạo thiện cảm, mở rộng mối quan hệ, tốt cho cả công việc lẫn tình cảm.",
  },
  {
    tieuDe: "CÁT LỢI",
    noiDung:
      "Cát khí vượng, mọi quyết định trong ngày đều có xu hướng mang lại kết quả tích cực. Nếu đã suy nghĩ kỹ, đây là lúc nên mạnh dạn hành động.",
  },
  {
    tieuDe: "THUẬN DUYÊN",
    noiDung:
      "Nhân duyên hài hòa, tình cảm tiến triển tốt đẹp. Người độc thân dễ gặp đối tượng phù hợp, người có đôi thêm thấu hiểu và gắn kết.",
  },
  {
    tieuDe: "TIẾN TÀI",
    noiDung:
      "Tài vận khởi sắc, có cơ hội tăng thu nhập hoặc mở ra nguồn tiền mới. Phù hợp tìm kiếm cơ hội hợp tác hoặc cải thiện tài chính cá nhân.",
  },
  {
    tieuDe: "MAY MẮN",
    noiDung:
      "Vận may đến từ những điều nhỏ bé và bất ngờ. Chỉ cần giữ tâm thế tích cực, bạn sẽ nhận ra nhiều cơ hội đáng quý.",
  },
  {
    tieuDe: "PHÁT TRIỂN",
    noiDung:
      "Học tập và kỹ năng có bước tiến rõ rệt. Kiến thức tích lũy hôm nay sẽ mang lại lợi ích lâu dài trong tương lai.",
  },
  {
    tieuDe: "ỔN ĐỊNH",
    noiDung:
      "Công việc diễn ra đều đặn, nhịp độ vừa phải, không áp lực lớn. Thích hợp duy trì tiến trình hiện tại và hoàn thiện những việc còn dang dở.",
  },
  {
    tieuDe: "QUÝ NHÂN",
    noiDung:
      "Có quý nhân xuất hiện đúng lúc, đưa ra lời khuyên hoặc hỗ trợ quan trọng. Hãy lắng nghe và trân trọng sự giúp đỡ này.",
  },
  {
    tieuDe: "CÁT TƯỜNG",
    noiDung:
      "Ngày lành cát tường, năng lượng tốt bao quanh. Rất thích hợp để khởi sự việc mới, ký kết, hoặc đặt nền móng cho kế hoạch dài hạn.",
  },
  {
    tieuDe: "THUẬN LỢI",
    noiDung:
      "Mọi việc diễn ra trôi chảy, từ đi lại, gặp gỡ đến trao đổi công việc đều suôn sẻ. Dễ đạt được sự đồng thuận.",
  },
  {
    tieuDe: "TIN VUI",
    noiDung:
      "Tin vui sắp đến, có thể liên quan đến công việc, tài chính hoặc tình cảm. Điều bạn mong chờ bấy lâu nay dần có kết quả tốt.",
  },
  {
    tieuDe: "LỘC NHỎ",
    noiDung:
      "Có lộc tài bất ngờ ngoài dự kiến, tuy không lớn nhưng đủ mang lại niềm vui và động lực tinh thần cho cả ngày.",
  },
  {
    tieuDe: "HÒA KHÍ",
    noiDung:
      "Gia đạo và môi trường làm việc hài hòa, ít xảy ra tranh cãi. Giao tiếp nhẹ nhàng sẽ giúp mọi việc thêm suôn sẻ.",
  },
  {
    tieuDe: "CÁT DUYÊN",
    noiDung:
      "Nhân duyên cát lành, dễ kết giao bạn mới hoặc mở rộng mối quan hệ hữu ích cho cả công việc lẫn cuộc sống.",
  },
  {
    tieuDe: "BƯỚC TIẾN",
    noiDung:
      "Công việc có chuyển biến tích cực, nỗ lực được ghi nhận. Dù tiến chậm nhưng là bước đi vững chắc.",
  },
  {
    tieuDe: "THẢNH THƠI",
    noiDung:
      "Tâm trạng nhẹ nhàng, đầu óc thư thái. Thích hợp tận hưởng hiện tại và dành thời gian cho bản thân.",
  },
  {
    tieuDe: "VƯỢNG KHÍ",
    noiDung:
      "Sinh khí dồi dào, tinh thần tập trung cao. Làm việc hiệu quả hơn thường ngày, dễ hoàn thành việc khó.",
  },
  {
    tieuDe: "CÁT LÀNH",
    noiDung:
      "Mọi việc diễn ra đúng kế hoạch đã định. Chỉ cần giữ nhịp độ ổn định, kết quả sẽ như mong muốn.",
  },
  {
    tieuDe: "PHÚ QUÝ",
    noiDung:
      "Tài chính ổn định, chi tiêu trong tầm kiểm soát. Không lo thiếu hụt, có thể yên tâm tính toán lâu dài.",
  },
  {
    tieuDe: "TỐT LÀNH",
    noiDung:
      "Ngày lành cho học tập, sáng tạo và trau dồi kiến thức. Những ý tưởng mới dễ hình thành và phát triển.",
  },
  {
    tieuDe: "THUẬN Ý",
    noiDung:
      "Những mong muốn nhỏ dễ đạt được, tâm nguyện giản dị có cơ hội thành hiện thực, mang lại sự hài lòng.",
  },
  {
    tieuDe: "HƯNG VƯỢNG",
    noiDung:
      "Thời vận đang lên cao, cơ hội tốt liên tiếp xuất hiện. Nếu chủ động nắm bắt và hành động đúng lúc, dễ gặt hái kết quả vượt mong đợi.",
  },
  {
    tieuDe: "CÁT PHÚC",
    noiDung:
      "Phúc khí lan tỏa, gia đạo yên ấm, lòng người hòa thuận. Tinh thần an vui là nền tảng giúp mọi việc thêm suôn sẻ.",
  },
  {
    tieuDe: "MỞ LỐI",
    noiDung:
      "Những bế tắc cũ dần được tháo gỡ, tư duy thông suốt hơn. Một hướng đi mới xuất hiện, mang lại hy vọng và động lực.",
  },
  {
    tieuDe: "TIẾN TRIỂN",
    noiDung:
      "Công việc hoặc dự án đang theo đuổi có dấu hiệu chuyển biến tích cực. Kiên trì thêm một chút sẽ thấy thành quả rõ ràng.",
  },
  {
    tieuDe: "AN NHIÊN",
    noiDung:
      "Không cần vội vàng hay gượng ép. Giữ tâm thế an nhiên, chậm mà chắc sẽ giúp tránh sai sót và đi đường dài.",
  },
  {
    tieuDe: "THIỆN DUYÊN",
    noiDung:
      "Gặp người thiện lành, dễ tìm được tiếng nói chung. Những cuộc trò chuyện mang lại cảm giác dễ chịu và sự đồng cảm.",
  },
  {
    tieuDe: "CÁT TÀI",
    noiDung:
      "Tài vận ổn định, chi tiêu hợp lý nên không xảy ra hao hụt. Phù hợp củng cố nền tảng tài chính hiện tại.",
  },
  {
    tieuDe: "VUI VẺ",
    noiDung:
      "Một ngày ngập tràn tiếng cười và năng lượng tích cực. Tâm trạng tốt giúp bạn lan tỏa niềm vui đến những người xung quanh.",
  },
  {
    tieuDe: "THUẬN THẾ",
    noiDung:
      "Thuận theo dòng chảy hiện tại sẽ có lợi hơn cưỡng cầu. Biết linh hoạt thích nghi, mọi việc sẽ tự nhiên hanh thông.",
  },
  {
    tieuDe: "CÁT MỸ",
    noiDung:
      "Cuộc sống hài hòa, tinh thần và vật chất cân bằng. Đây là trạng thái đẹp để duy trì lâu dài và trân trọng những gì đang có.",
  },
];

export default function Boique() {
  const navigate = useNavigate();
  const [isShaking, setIsShaking] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedQue, setSelectedQue] = useState<Que | null>(null);

  const handleGieoQue = () => {
    setIsShaking(true);
    setShowModal(false);

    setTimeout(() => {
      setIsShaking(false);
      const randomQue = LICH_QUE[Math.floor(Math.random() * LICH_QUE.length)];
      setSelectedQue(randomQue);
      setShowModal(true);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Back button: fixed cho an toàn notch + không bị trôi */}
      <button
        onClick={() => navigate("/")}
        className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 flex items-center gap-1 px-4 py-2 bg-[#4a6fa5]/90 text-white text-sm rounded-full shadow-lg hover:bg-[#3b5984] cursor-pointer transition-all"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
        Trang chủ
      </button>

      {/* Background */}
      <img
        src={bg}
        alt="Bói quẻ background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center
  px-4 sm:px-6
  pt-16 sm:pt-20
">
        {/* Title */}
        <h1 className="font-handwriting-title text-vietnam-art text-center text-[36px] sm:text-[48px] md:text-[64px] font-normal leading-tight">
          GIEO QUẺ ĐẦU NĂM
        </h1>

        {/* Subtitle */}
        <p className="font-handwriting-sub text-vietnam-art/80 mt-1 text-center text-[16px] sm:text-[18px] md:text-[22px]">
          Quẻ May Mắn Của Bạn Là....
        </p>

        {/* Center jar + button */}
        <div className="mt-8 sm:mt-12 flex flex-col items-center">
          {/* Jar: scale theo màn, không bị cứng 300x300 */}
          <img
            src={jar}
            alt="Ống quẻ"
            className={`
              w-[min(70vw,300px)] h-[min(70vw,300px)]
              object-contain
              drop-shadow-[0_12px_28px_rgba(0,0,0,0.18)]
              transition-transform
              ${isShaking ? "animate-shake" : ""}
            `}
          />

          {/* Button */}
          <button
            type="button"
            className="
              mt-5 sm:mt-6
              rounded-xl
              px-8 sm:px-10 py-3
              text-[16px] sm:text-[18px]
              font-extrabold
              tracking-widest
              text-white
              shadow-[0_10px_22px_rgba(0,0,0,0.22)]
              transition
              active:scale-[0.98]
              cursor-pointer
              disabled:opacity-70
            "
            style={{
              background:
                "linear-gradient(180deg, rgba(120,80,180,1) 0%, rgba(70,40,140,1) 100%)",
            }}
            onClick={handleGieoQue}
            disabled={isShaking}
          >
            {isShaking ? "ĐANG GIEO..." : "ẤN"}
          </button>

          {/* Modal */}
          {showModal && selectedQue && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-[#fffcf0] border-4 border-red-700 rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center relative shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[80vh] overflow-auto">
                {/* Close */}
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-3 right-4 text-2xl font-bold text-red-700 hover:text-red-500 cursor-pointer transition-colors"
                  aria-label="Close"
                >
                  &times;
                </button>

                {/* Badge */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-700 text-white px-6 py-1 rounded-full font-bold shadow-md">
                  QUẺ CỦA BẠN
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-black text-red-700 mt-6 mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {selectedQue.tieuDe}
                </h2>

                <div className="w-16 h-1 bg-red-200 mx-auto mb-5 sm:mb-6"></div>

                <p className="text-gray-700 italic text-base sm:text-lg leading-relaxed font-handwriting-sub">
                  "{selectedQue.noiDung}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
