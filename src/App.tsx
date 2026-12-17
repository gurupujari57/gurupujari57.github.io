import { useEffect } from 'react';
import { Background } from './components/Background';
import { Contact } from './components/Contact';
import { DevOps } from './components/DevOps';
import { Hero } from './components/Hero';
import { BankingPlatform } from './components/BankingPlatform';
import { Nav } from './components/Nav';
import { ShoppingWebsite } from './components/ShoppingWebsite';
import { Skills } from './components/Skills';
import { profile } from './data/profile';

export function App() {
  // Sections exist only after React renders, so links like /#projects need a scroll on load.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <BankingPlatform />
        <ShoppingWebsite />
        <DevOps />
        <Background />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  );
}
