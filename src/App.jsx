import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Lecture1 from "./pages/Lecture1";
import Lecture2 from "./pages/Lecture2";
import Lecture3 from "./pages/Lecture3";
import Lecture4 from "./pages/Lecture4";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lecture/1" element={<Lecture1 />} />
      <Route path="/lecture/2" element={<Lecture2 />} />
      <Route path="/lecture/3" element={<Lecture3 />} />
      <Route path="/lecture/4" element={<Lecture4 />} />
    </Routes>
  );
}

export default App;
