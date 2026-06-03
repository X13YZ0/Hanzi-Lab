import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import ReaderPage from './pages/ReaderPage';
import VocabPage from './pages/VocabPage';
import WritePage from './pages/WritePage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="main-nav">
          <NavLink to="/" end className="nav-link">📖 อ่าน</NavLink>
          <NavLink to="/vocab" className="nav-link">⭐ คลังศัพท์</NavLink>
          <NavLink to="/write" className="nav-link">🖌️ ฝึกเขียน</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<ReaderPage />} />
          <Route path="/vocab" element={<VocabPage />} />
          <Route path="/write" element={<WritePage />} />
        </Routes>
        {/* ปุ่มเสียงฝน (UI เท่านั้น) */}
        <div className="rain-toggle" title="เสียงฝน">
          🌧️
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;