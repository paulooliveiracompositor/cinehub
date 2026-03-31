import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-zinc-800 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
              Privacidade
            </h1>
          </div>
          <p className="text-zinc-500 text-lg">
            Sua privacidade é nossa prioridade.
          </p>
        </motion.header>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert prose-zinc max-w-none space-y-8 text-zinc-400"
        >
          <section className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4 flex items-center gap-2">
              <Lock className="w-6 h-6 text-emerald-600" />
              1. Coleta de Dados
            </h2>
            <p>
              Nosso aplicativo é projetado para ser o mais privado possível. 
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>**Não coletamos** informações de identificação pessoal sem seu consentimento.</li>
              <li>**Sincronização Local**: Suas listas de "Favoritos" e "Minha Lista" são armazenadas localmente no seu navegador (LocalStorage).</li>
              <li>**Cookies**: Utilizamos apenas cookies técnicos essenciais para o funcionamento do site.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4">2. Serviços de Terceiros</h2>
            <p>
              Utilizamos APIs de terceiros para fornecer conteúdo:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>**TMDB (The Movie Database)**: Para informações e metadados de filmes.</li>
              <li>**YouTube**: Para a reprodução de vídeos. Ao assistir a um vídeo, você está sujeito à Política de Privacidade do Google/YouTube.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4">3. Segurança</h2>
            <p>
              Implementamos medidas de segurança padrão da indústria para proteger qualquer dado que possa ser processado, embora nenhum método de transmissão pela internet seja 100% seguro.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4">4. Alterações</h2>
            <p>
              Podemos atualizar nossa Política de Privacidade periodicamente. Recomendamos que você revise esta página para quaisquer mudanças.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
};
