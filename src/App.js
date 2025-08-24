import React from 'react';
import GlobalStyles from './styles/GlobalStyles';
import Scene3D from './components/3d/Scene3D';
import Header from './components/header/Header';
import Hero from './components/hero/Hero';
import About from './components/about/About';
import Experience from './components/experience/Experience';
import Skills from './components/skills/Skills';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';

function App() {
  return (
    <>
      <GlobalStyles />
      <Scene3D />
      <Header />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
