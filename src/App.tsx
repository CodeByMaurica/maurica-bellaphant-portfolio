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
import PortfolioStats from "./components/PortfolioStats";
import SkillsMatrix from "./components/SkillsMatrix";
import CurrentFocus from "./components/CurrentFocus";
import Learning from "./components/Learning";
import FeaturedProject from "./components/FeaturedProject";
import GitHubSection from "./components/GitHubSection";

function App() {
  return (
    <>
      <Navbar />

<Hero />

<PortfolioStats />

<Metrics />

<TechStack />

<SkillsMatrix />

<Skills />

<FeaturedProject />

<Projects />

<Experience />

<About />

<CurrentFocus />

<Learning />

<WhyHireMe />

<GitHubSection />

<Contact />

<Footer />
    </>
  );
}

export default App;