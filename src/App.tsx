import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Toolchain from './components/Toolchain';
import Gallery from './components/Gallery';
import Multimedia from './components/Multimedia';
import Reflection from './components/Reflection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#131313] min-h-screen text-on-surface font-sans selection:bg-secondary selection:text-black scroll-smooth">
      <Navigation />
      <Hero />
      <Introduction />
      <Toolchain />
      <Gallery />
      <Multimedia />
      <Reflection />
      <Footer />
    </div>
  );
}

