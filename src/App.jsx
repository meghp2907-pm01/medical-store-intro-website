
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";

import Home from "./Pages/Home";
import About from "./Pages/About";



function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;