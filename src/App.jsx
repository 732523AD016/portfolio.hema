import React from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Home from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      
      {/* 1. id="home" <Home /> */}
      <div id="home">
        <Home />
      </div>

      {/* */}
      <div id="about">
        <About />
      </div>

      <div id="skills">
        <Skills />
      </div>

      {/* */}
      <div id="services">
        <Projects />
      </div>

      <div id="education">
        <Education />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <Footer />
    </>
  );
}

export default App;