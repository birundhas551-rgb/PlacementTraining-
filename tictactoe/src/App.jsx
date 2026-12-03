
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />
        <Route path="/page3" element={<Page3 />} />
      </Routes>

      <footer className="footer">
        <h2>NOVA<span>.</span></h2>
        <p>Creating digital experiences beyond imagination.</p>
        <p>© 2026 NOVA. All rights reserved.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
