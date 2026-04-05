import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Store from "./pages/Store";
import Sale from "./pages/Sale";
import Event from "./pages/Event";
import Cake from "./pages/Cake";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/store" element={<Store />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/event" element={<Event />} />
        <Route path="/menu/cake" element={<Cake />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
