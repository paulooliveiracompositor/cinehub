import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Scale, FileText } from 'lucide-react';

export const Terms: React.FC = () => {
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
              <Scale className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
              Termos de Uso
            </h1>
          </div>
          <p className="text-zinc-500 text-lg">
            Última atualização: Março de 2026
          </p>
        </motion.header>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert prose-zinc max-w-none space-y-8 text-zinc-400"
        >
          <section>
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e usar este aplicativo, você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.
            </p>
          </section>

          <section className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-red-600" />
              2. Licença e Conteúdo (Domínio Público)
            </h2>
            <p className="text-white font-medium">
              Este aplicativo atua como um agregador de conteúdo audiovisual que se encontra em **Domínio Público** ou sob licenças que permitem a livre distribuição (como Creative Commons).
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Não reivindicamos direitos autorais sobre os filmes exibidos.</li>
              <li>O conteúdo é servido via incorporação (embed) de plataformas terceiras (como YouTube).</li>
              <li>Respeitamos a Lei de Direitos Autorais e incentivamos a preservação da memória cinematográfica.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4">3. Uso do Serviço</h2>
            <p>
              O serviço é fornecido "como está" para fins de entretenimento e educação. Não garantimos a disponibilidade ininterrupta dos vídeos, uma vez que dependemos de provedores externos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white uppercase italic tracking-tight mb-4">4. Propriedade Intelectual do App</h2>
            <p>
              Embora os filmes sejam de domínio público, o design, código-fonte, logotipos e organização do aplicativo são de propriedade exclusiva dos seus desenvolvedores e protegidos por leis de propriedade intelectual.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
};
