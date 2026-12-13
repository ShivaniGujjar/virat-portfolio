import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkGrid from "./components/WorkGrid";
import Toolkit from "./components/Toolkit";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF7F0] text-[#231815]">
      <Navbar />
      <main>
        <Hero />
        <WorkGrid />
        <Toolkit />
      </main>
      <Footer />
    </div>
  );
}