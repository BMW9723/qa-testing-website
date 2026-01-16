import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Tools from "./components/Tools";
import Domains from "./components/Domains";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Tools />
      <Domains />
      <Footer />
    </>
  );
}

export default App;
