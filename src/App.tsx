/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { Search } from './components/Search';
import { Collections } from './components/Collections';
import { Channels } from './components/Channels';
import { MovieDetails } from './components/MovieDetails';
import { Terms } from './components/Terms';
import { Privacy } from './components/Privacy';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/channels" element={<Channels />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Routes>
        </main>
        
        <footer className="py-12 border-t border-zinc-900 mt-20">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-zinc-500 text-sm">
              © 2026 Cineclube. Todos os direitos reservados.
            </div>
            <div className="flex gap-8 text-zinc-500 text-sm">
              <Link to="/terms" className="hover:text-white transition-colors">Termos</Link>
              <Link to="/privacy" className="hover:text-white transition-colors">Privacidade</Link>
              <a href="mailto:contato@cineclube.com" className="hover:text-white transition-colors">Contato</a>
            </div>
            <div className="text-zinc-700 text-xs uppercase tracking-widest font-bold">
              Powered by TMDB
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
