import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./componants/Header";
import About from "./componants/About";
import Skills from "./componants/Skills";
import Contact from "./componants/Contact";
import Footer from "./componants/Footer";
import './App.css'

function App() {

  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.init({
        duration: 1000,
        once: true,
        mirror: false,
      });
      AOS.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Header />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
