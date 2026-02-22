import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import ParticleField from './components/3D/ParticleField';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Blog from './components/Blog/Blog';
import Resume from './components/Resume/Resume';
import Contact from './components/Contact/Contact';
import SocialLinks from './components/SocialLinks/SocialLinks';
import Footer from './components/Footer/Footer';
import BlogPage from './pages/BlogPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black transition-colors duration-300 relative">
        {/* Global Static 3D Background - Visible Throughout Entire Site */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
          <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
            <Suspense fallback={null}>
              <ParticleField count={2000} />
            </Suspense>
          </Canvas>
        </div>

        {/* Cyber Grid Overlay */}
        <div className="fixed top-0 left-0 w-full h-full cyber-grid opacity-20 pointer-events-none z-0"></div>

        {/* Content - All sections now on top of the global background */}
        <div className="relative z-10">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Hero />
                <About />
                <Services />
                <Projects />
                <Skills />
                <Blog />
                <Resume />
                <SocialLinks />
                <Contact />
                <Footer />
              </>
            }
          />

          {/* Blog Page */}
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

