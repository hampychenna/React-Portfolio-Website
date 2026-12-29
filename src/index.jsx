import React from "react";

import Header from "./Header.jsx";
import Home from "./home.jsx";
import About from "./About.jsx";
import Skills from "./skills.jsx";
import Projects from "./project.jsx";
import Contact from "./contact.jsx";
import Footer from "./footer.jsx";

function Index() {
  return (
    <>
      <Header />

      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Index;