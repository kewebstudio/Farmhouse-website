import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Amenities from "./pages/Amenities";
import Gallery from "./pages/Gallery";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";

import ScrollTop from "./components/ScrollTop";
import ScrollToTop from "./components/ScrollToTop";
import WhatsappButton from "./components/WhatsappButton";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <WhatsappButton />
      <ScrollTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;