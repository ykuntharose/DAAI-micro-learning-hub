import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Channel from './pages/Channel';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analytics" element={<Home initialCategory="Data Analytics" />} />
        <Route path="/ai-ml" element={<Home initialCategory="AI & Machine Learning" />} />
        <Route path="/channel" element={<Channel />} />
      </Routes>
    </div>
  );
}

export default App;
