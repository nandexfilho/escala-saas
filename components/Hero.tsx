import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block px-4 py-1.5 bg-brand-yellow/20 border border-brand-yellow/50 rounded-full mb-6"
                >
                    <span className="text-sm font-bold text-brand-black uppercase tracking-wide">Não dependa da sorte para crescer</span>
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight text-brand-black mb-6 leading-[1.1]"
                >
                    Ganhe Previsibilidade e Escala seu SaaS em 2026!
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg text-gray-600 mb-8 leading-relaxed"
                >
                    Gestores, diretores e fundadores: o caos de metas desalinhadas e faturamento imprevisível pode se tornar uma máquina de crescimento organizada.
                    <br/><br/>
                    <span className="text-brand-black font-medium">É isso que o Checklist Estratégico para SaaS B2B fará.</span>
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <button className="group px-8 py-4 bg-brand-black text-white rounded-full font-bold text-lg inline-flex items-center gap-3 hover:scale-105 hover:shadow-xl transition-all duration-300">
                        ESCALAR AGORA
                        <span className="bg-white/20 rounded-full p-1 group-hover:translate-x-1 transition-transform">
                            <ArrowRight className="w-4 h-4 text-white" />
                        </span>
                    </button>
                    <p className="mt-4 text-sm text-gray-500">Acesso imediato • Garantia de 7 dias</p>
                </motion.div>
            </div>

            {/* Right Visual: 3D Book Mockup */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex-1 w-full max-w-md lg:max-w-full flex justify-center"
            >
                <div className="relative w-[300px] h-[420px] bg-brand-black rounded-r-2xl rounded-l-md shadow-2xl transform rotate-y-12 rotate-z-3 hover:rotate-y-0 hover:rotate-z-0 transition-all duration-500 group perspective-1000">
                    {/* Spine Effect */}
                    <div className="absolute left-0 top-0 bottom-0 w-4 bg-gray-800 rounded-l-md z-10 shadow-inner"></div>
                    
                    {/* Cover Content */}
                    <div className="absolute inset-0 ml-4 bg-gradient-to-br from-gray-900 to-black rounded-r-2xl overflow-hidden border-r border-t border-b border-gray-800 p-8 flex flex-col justify-between">
                        
                        {/* Header */}
                        <div className="space-y-2">
                            <div className="w-12 h-12 bg-brand-yellow rounded-lg flex items-center justify-center mb-4">
                                <div className="grid grid-cols-2 gap-1">
                                    <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                                    <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                                    <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                                    <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                                </div>
                            </div>
                            <h3 className="text-brand-yellow font-medium tracking-widest text-xs uppercase">Checklist Estratégico</h3>
                            <h2 className="text-white text-3xl font-bold leading-tight">Para SaaS B2B</h2>
                        </div>

                        {/* Chart Graphic */}
                        <div className="relative h-32 w-full mt-4">
                            <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-700"></div>
                            <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-700"></div>
                            <svg className="w-full h-full" preserveAspectRatio="none">
                                <path d="M0,120 C50,110 100,90 150,50 C200,10 250,0 280,0" fill="none" stroke="#FFD066" strokeWidth="3" />
                                <path d="M0,120 L280,0 L280,120 Z" fill="url(#gradient)" opacity="0.2" />
                                <defs>
                                    <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#FFD066" />
                                        <stop offset="100%" stopColor="transparent" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            {/* Arrow Icon overlay */}
                            <div className="absolute top-0 right-0 bg-brand-yellow p-2 rounded-full shadow-lg transform -translate-y-1/2">
                                <ArrowRight className="text-black w-4 h-4 -rotate-45" />
                            </div>
                        </div>

                        {/* Footer */}
                        <div>
                            <div className="text-6xl font-bold text-white/10 absolute bottom-4 right-4">2026</div>
                            <p className="text-gray-400 text-sm font-medium relative z-10">Da Sobrevivência à Escala</p>
                        </div>
                    </div>

                    {/* Pages effect on side */}
                    <div className="absolute top-2 bottom-2 right-0 w-3 bg-white rounded-r-sm transform translate-x-2 border-l border-gray-200"></div>
                    <div className="absolute top-3 bottom-3 right-0 w-2 bg-gray-100 rounded-r-sm transform translate-x-3 border-l border-gray-200"></div>
                </div>
            </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce">
             <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center p-1">
                 <div className="w-1 h-2 bg-gray-400 rounded-full"></div>
             </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;