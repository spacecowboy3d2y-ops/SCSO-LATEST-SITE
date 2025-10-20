
import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import DonateModal from './components/DonateModal.tsx';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import Programs from './pages/Programs.tsx';
import Contact from './pages/Contact.tsx';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <HashRouter>
      <div className="bg-secondary text-dark font-sans">
        <Header onDonateClick={openModal} />
        <main>
          <Routes>
            <Route path="/" element={<Home onDonateClick={openModal} />} />
            <Route path="/about" element={<About onDonateClick={openModal} />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <DonateModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </HashRouter>
  );
}

export default App;