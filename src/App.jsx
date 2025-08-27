// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import CreateMatch from './pages/CreateMatch';
import FieldBooking from './pages/FieldBooking';
import PlayerProfiles from './pages/PlayerProfiles';
import LiveScores from './pages/LiveScores';
import Login from './pages/Login';
import LocalMatches from './pages/LocalMatches';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-match" element={<CreateMatch />} />
            <Route path="/field-booking" element={<FieldBooking />} />
            <Route path="/player-profiles" element={<PlayerProfiles />} />
            <Route path="/live-scores" element={<LiveScores />} />
            <Route path="/login" element={<Login />} />
            <Route path="/local-matches" element={<LocalMatches />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
