import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Fleet from "./components/Fleet";
import Services from "./components/Services";
import Packages from "./components/Packages";
import AllIndia from "./components/AllIndia";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Tracker from "./components/Tracker";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <>
      <Navbar /><Hero /><Stats /><Fleet /><Services /><Packages /><AllIndia />
      <Gallery /><Reviews /><Tracker /><Contact /><Footer /><FloatingWhatsApp />
    </>
  );
}
