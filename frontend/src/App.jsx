import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navebar from "./components/Navebar";

function App() {
  return (
    <div className="App">
      <Router>
        <Navebar />
        <div className="pages">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<h1>About Page</h1>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
