import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import TechStack from "./components/TechStack";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import WhyHireMe from "./components/WhyHireMe";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Metrics />
      <TechStack />
      <Skills />
      <Projects />
      <Experience />
      <About />
      <WhyHireMe />
      <Contact />
      <Footer />
    </>
  );
}

export default App;