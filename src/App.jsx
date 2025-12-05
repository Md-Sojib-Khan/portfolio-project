import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage'; // This will contain all sections
import ProjectDetails from './pages/ProjectDetails';
import Footer from './components/Footer';
import './App.css';

// This component handles scrolling to sections
const HomePageWithScroll = () => {
  const location = useLocation();
  
  React.useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return <HomePage />;
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <Helmet>
            <title>Sojib Khan | Web Developer</title>
            <meta name="description" content="Professional portfolio of Sojib Khan, a Full Stack Web Developer" />
            <meta name="theme-color" content="#10b981" />
          </Helmet>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePageWithScroll />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            {/* Redirect all other paths to home */}
            <Route path="*" element={<HomePageWithScroll />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;