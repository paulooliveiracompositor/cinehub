import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, ExternalLink, Info, Tv, Search } from 'lucide-react';
import { YOUTUBE_CHANNELS } from '../constants/channels';

export const Channels: React.FC = () => {
  const handleSearch = (query: string) => {
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-600 rounded-lg">
              <Youtube className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter">
              Canais Curados
            </h1>
          </div>
          <p className="text-zinc-500 text-lg max-w-2xl leading-relaxed">
            Nossa seleção de canais parceiros no YouTube especializados em cinema clássico, 
            raridades e filmes completos em domínio público.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {YOUTUBE_CHANNELS.map((channel, index) => (
            <motion.div
              key={channel.handle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-zinc-900/30 border border-zinc-800/50 rounded-3xl p-8 hover:bg-zinc-900/50 transition-all hover:border-zinc-700 backdrop-blur-sm overflow-hidden"
            >
              {/* Background Accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-20 ${channel.color}`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-4 rounded-2xl ${channel.color} shadow-xl`}>
                    <Tv className="w-8 h-8 text-white" />
                  </div>
                  <a 
                    href={channel.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-all"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-2">
                  {channel.name}
                </h2>
                <p className="text-red-500 font-bold text-sm mb-4 tracking-widest uppercase">
                  {channel.handle}
                </p>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 min-h-[3rem]">
                  {channel.description}
                </p>

                <div className="flex flex-col gap-3">
                  <a 
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-zinc-800 hover:bg-red-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <Youtube className="w-5 h-5" />
                    <span>Acessar Canal</span>
                  </a>

                  {channel.isSearchCard && (
                    <button 
                      onClick={() => handleSearch('filmes brasileiros antigos completos')}
                      className="w-full py-4 bg-green-600/10 hover:bg-green-600 text-green-500 hover:text-white border border-green-600/20 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <Search className="w-5 h-5" />
                      <span>Buscar Filmes Brasileiros</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <section className="mt-24 p-12 bg-zinc-900/20 border border-zinc-800/50 rounded-[3rem] text-center">
          <div className="max-w-2xl mx-auto">
            <Info className="w-12 h-12 text-zinc-700 mx-auto mb-6" />
            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4">
              Por que estes canais?
            </h3>
            <p className="text-zinc-500 leading-relaxed">
              Estes canais são referências na preservação do cinema clássico no Brasil. 
              Eles disponibilizam obras que muitas vezes não estão em plataformas de streaming 
              comerciais, mantendo viva a memória do cinema mundial.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
