import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const PainPoints: React.FC = () => {
  return (
    <section className="bg-brand-black text-white py-24 px-4 md:px-8 rounded-3xl md:rounded-[4rem] mx-2 md:mx-4 relative overflow-hidden">
       {/* Background noise/grain if desired, keeping simple for now */}
       
       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
           
           {/* Video Section */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="flex-1 w-full"
           >
                <div className="relative aspect-video rounded-3xl overflow-hidden border-4 border-gray-800 shadow-2xl bg-black">
                     <iframe 
                        width="100%" 
                        height="100%" 
                        src="https://www.youtube.com/embed/H5Wq8petmjA?si=2O3wYyZ3xQ4qW7W5" 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                        className="absolute inset-0"
                     ></iframe>
                </div>
           </motion.div>

           {/* Text Content */}
           <div className="flex-1 space-y-8">
               <motion.h2 
                 initial={{ opacity: 0, x: 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="text-3xl md:text-5xl font-bold leading-tight"
               >
                   A Dor que Todo Líder SaaS Conhece
               </motion.h2>

               <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                   <p>
                       <strong className="text-brand-yellow">Sua empresa sobrevive, mas escala?</strong>
                   </p>
                   <p>
                       Sem planejamento claro, você perderá tempo, recursos e oportunidades em 2026. Equipes desalinhadas, metas vagas e crescimento instável podem roubar seu sono e limitar o seu faturamento.
                   </p>
                   <p className="border-l-4 border-brand-yellow pl-6 italic">
                       "Imagine previsibilidade total: metas batidas, roadmap definido e receita crescendo mês a mês."
                   </p>
               </div>
           </div>

       </div>
    </section>
  );
};

export default PainPoints;