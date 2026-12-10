import { useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router";
import Url from "./pages/url";
import Register from "./pages/Register";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
             <Route path="/" element={<Url />} />
          <Route path="/url" element={<Url />} />

          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
