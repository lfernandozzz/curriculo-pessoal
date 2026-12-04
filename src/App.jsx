import React, { useEffect, useState } from 'react';
import { About, Contact, Education, Header, Hero, Projects, Skills } from './components';

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('tema') === 'dark');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('tema', darkMode ? 'dark' : 'light');
    window.lucide?.createIcons();
  }, [darkMode, menuOpen]);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    document.querySelectorAll('.navigation a').forEach((link) => link.addEventListener('click', closeMenu));
    return () => document.querySelectorAll('.navigation a').forEach((link) => link.removeEventListener('click', closeMenu));
  }, []);

  return <>
    <Header darkMode={darkMode} menuOpen={menuOpen} onToggleTheme={() => setDarkMode((value) => !value)} onToggleMenu={() => setMenuOpen((value) => !value)} />
    <main><Hero /><About /><Education /><Projects /><Skills /><Contact /></main>
    <footer className="footer"><div className="container footer-content"><p>© {new Date().getFullYear()} Luis Fernando Santos Sampaio.</p><a href="#inicio">Voltar ao início ↑</a></div></footer>
  </>;
}

export default App;
