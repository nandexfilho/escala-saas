import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Check, FileText } from 'lucide-react';

const MethodologyItem = ({ number, title, delay }: { number: string, title: string, delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
      <div className="relative bg-gray-900 border border-gray-700 hover:border-cyan-400/50 p-4 md:p-6 rounded-xl flex items-center gap-4 transition-colors duration-300">
        <div className="flex-shrink-0 w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-400 font-bold">
            {number}
        </div>
        <h3 className="text-white font-medium text-lg md:text-xl">{title}</h3>
        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
            <Check className="text-cyan-400 w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
};

const Methodology: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  
  // 3D Tilt Effect Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * 32.5;
    const mouseY = (e.clientY - rect.top) * 32.5;

    const rX = (mouseY / height - 32.5 / 2) * -1;
    const rY = (mouseX / width - 32.5 / 2);

    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="bg-brand-black py-32 px-4 md:px-8 relative overflow-hidden perspective-1000">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-cyan-900/10 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[128px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            
            {/* Left Content (Static for readability) */}
            <div className="flex-1 space-y-8 z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-2 block">O Blueprint Exclusivo</span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Método <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-200">
                            SaaS Estratégico
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        Não é apenas teoria. É um sistema passo-a-passo projetado para tirar a aleatoriedade do seu crescimento. Cada módulo constrói a fundação para o próximo nível de MRR.
                    </p>
                </motion.div>

                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="p-3 bg-brand-yellow rounded-lg text-black">
                        <FileText size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-white">+ 90 Páginas</div>
                        <div className="text-sm text-gray-400">de conteúdo estratégico prático para sua equipe</div>
                    </div>
                </div>
            </div>

            {/* Right Interactive List */}
            <div className="flex-1 w-full perspective-1000">
                <motion.div
                    ref={ref}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{ transform }}
                    className="relative w-full bg-gray-800/50 backdrop-blur-xl border border-gray-700 p-8 md:p-10 rounded-3xl shadow-2xl"
                >
                    {/* Floating Badge */}
                    <div className="absolute -top-6 -right-6 bg-brand-yellow text-brand-black px-6 py-2 rounded-full font-bold shadow-lg transform rotate-12 z-20 border-4 border-brand-black">
                        Passo a Passo
                    </div>

                    <div className="space-y-4 relative z-10">
                        <MethodologyItem 
                            number="1." 
                            title="A Base da Estratégia SaaS" 
                            delay={0.1} 
                        />
                        <MethodologyItem 
                            number="2." 
                            title="O Checklist do CEO Organizado" 
                            delay={0.2} 
                        />
                        <MethodologyItem 
                            number="3." 
                            title="OKRs Práticas para SaaS" 
                            delay={0.3} 
                        />
                        <MethodologyItem 
                            number="4." 
                            title="Planejamento Tático 2026" 
                            delay={0.4} 
                        />
                    </div>
                    
                    {/* Background Grid Pattern inside card */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] rounded-3xl pointer-events-none"></div>
                </motion.div>
            </div>

        </div>
    </section>
  );
};

export default Methodology;