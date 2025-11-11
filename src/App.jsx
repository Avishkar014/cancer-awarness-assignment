import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Stories from "./components/Stories";
import QuoteSection from "./components/Qoute";
import ContactForm from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <About />
      <Stories />  
      <QuoteSection />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default App;
