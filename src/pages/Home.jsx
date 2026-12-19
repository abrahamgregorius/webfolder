import Header from "../components/portfolio/Header.jsx";
import Hero from "../components/portfolio/Hero.jsx";
import About from "../components/portfolio/About.jsx";
import SelectedWork from "../components/portfolio/SelectedWork.jsx";
import Experience from "../components/portfolio/Experience.jsx";
import Achievements from "../components/portfolio/Achievements.jsx";
import Education from "../components/portfolio/Education.jsx";
import Skills from "../components/portfolio/Skills.jsx";
import Footer from "../components/portfolio/Footer.jsx";
import useReveal from "../hooks/useReveal.js";
import "../styles/portfolio.css";

export default function Home() {
  useReveal();
  return (
    <div className="portfolio" id="top">
      <div className="pf-container">
        <Header />
        <main>
          <Hero />
          <About />
          <SelectedWork />
          <Experience />
          <Achievements />
          <Education />
          <Skills />
        </main>
        <Footer />
      </div>
    </div>
  );
}
