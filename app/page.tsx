import Navbar from "@/components/Navbar";
import Home from "./Home/page";
import About from "./About/page";
import FormDate from "./Form/page";
import Initiatives from "./Initiatives/page";
import Leadership from "./Leadership/page";
import Highlights from "./Highlights/page";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function Page() {
  return (
    <div className="flex flex-col w-full overflow-x-clip relative">
      <Navbar />
      
      {/* Sections stacked for continuous scrolling */}
      <Home />
      <About />
      <FormDate />
      <Initiatives />
      <Leadership />
      <Highlights />
      
      <Footer />
      
      {/* Fixed bottom/side floating buttons (e.g., WhatsApp, Contact) */}
      <FloatingActions />
    </div>
  );
}