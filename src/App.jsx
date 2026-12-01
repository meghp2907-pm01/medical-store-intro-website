
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";


import About from "./Pages/About";



function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;