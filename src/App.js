import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureArticles from './components/FeatureArticles';
import FeatureTutorials from './components/FeatureTutorials';
import Footer from './components/Footer';
import About from './components/About';

function App() {
  return (
    <Router>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/" element={<HeroSection />} />
        <Route path="/articles" element={<FeatureArticles />} />
        <Route path="/tutorials" element={<FeatureTutorials />} />
        <Route path="/about" element={<div style={{ padding: '2rem' }}><h2>About DEV@Deakin</h2></div>} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
