/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import BackgroundEffects from './components/BackgroundEffects';
import { useRouter } from './lib/router';
import Certificates from './components/Certificates';

export default function App() {
  const { path } = useRouter();
  const isCertificatesPage = path.startsWith('/certificates');

  return (
    <div className="bg-white dark:bg-[#050505] text-zinc-900 dark:text-[#e0e0e0] font-sans min-h-screen selection:bg-black/20 dark:selection:bg-white/20 selection:text-black dark:selection:text-white relative transition-colors duration-300">
      <BackgroundEffects />
      <CustomCursor />
      <Navbar />
      {isCertificatesPage ? (
        <Certificates />
      ) : (
        <>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </>
      )}
      <Footer />
    </div>
  );
}

