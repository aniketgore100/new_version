import { Routes, Route, Navigate } from 'react-router-dom';
import ScrollManager from './components/ScrollManager.jsx';
import { ScrollReveal, StickyCta } from './components/Marketing.jsx';
import Home from './pages/Home.jsx';
import RC500 from './pages/products/RC500.jsx';
import RC500Outdoor from './pages/products/RC500Outdoor.jsx';
import T62 from './pages/products/T62.jsx';
import T35 from './pages/products/T35.jsx';
import ECB100 from './pages/products/ECB100.jsx';
import TK920 from './pages/products/TK920.jsx';
import TK920Plus from './pages/products/TK920Plus.jsx';
import TK100 from './pages/products/TK100.jsx';
import RCVx3 from './pages/products/RCVx3.jsx';
import TA945S from './pages/products/TA945S.jsx';
import ST120 from './pages/products/ST120.jsx';

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/rc500" element={<RC500 />} />
        <Route path="/products/rc500-outdoor" element={<RC500Outdoor />} />
        <Route path="/products/t62" element={<T62 />} />
        <Route path="/products/t35" element={<T35 />} />
        <Route path="/products/ecb100" element={<ECB100 />} />
        <Route path="/products/tk920" element={<TK920 />} />
        <Route path="/products/tk920-plus" element={<TK920Plus />} />
        <Route path="/products/tk100" element={<TK100 />} />
        <Route path="/products/rcvx3" element={<RCVx3 />} />
        <Route path="/products/ta945-s" element={<TA945S />} />
        <Route path="/products/st120" element={<ST120 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScrollReveal />
      <StickyCta />
    </>
  );
}
