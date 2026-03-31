import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Film, Search, Heart, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white font-black text-2xl tracking-tighter italic">
          <Film className="w-8 h-8 text-white fill-white" />
          CINECLUBE
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={({ isActive }) => `text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-white' : 'text-zinc-400'}`}>
            Início
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => `text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-white' : 'text-zinc-400'}`}>
            Busca
          </NavLink>
          <NavLink to="/collections" className={({ isActive }) => `text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-white' : 'text-zinc-400'}`}>
            Minha Lista
          </NavLink>
          <NavLink to="/channels" className={({ isActive }) => `text-sm font-medium transition-colors hover:text-white ${isActive ? 'text-white' : 'text-zinc-400'}`}>
            Canais
          </NavLink>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/search" className="p-2 text-zinc-400 hover:text-white">
            <Search className="w-5 h-5" />
          </Link>
          <button className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};
