import { useState, useEffect } from 'react'
import { CrudPage } from './pages'


function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="app-root">
      <CrudPage theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}/>
    </div>
  )
}

export default App
