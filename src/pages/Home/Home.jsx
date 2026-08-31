import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <div className="min-h-screen transition-colors duration-500 bg-white dark:bg-gray-950">
      <Navbar />

      <main>
        <Hero />
      </main>

      <Footer />
    </div>
  );
};

export default Home;