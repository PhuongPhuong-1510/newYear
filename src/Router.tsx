import { Routes, Route, Navigate } from "react-router-dom";
import App from "./App";
import Boique from "./Boique";
import Lixi from "./Lixi";
import Phaohoa from "./PhaoHoa";



export default function Router() {
  return (
    <Routes>
      {/* Home countdown */}
      <Route path="/" element={<App />} />

      {/* Bói quẻ */}
      <Route path="/boique" element={<Boique />} />

      {/* Lì xì / Pháo hoa (chưa làm) */}
      <Route path="/lixi" element={<Lixi />} />
      <Route path="/phaohoa" element={<Phaohoa />} />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
