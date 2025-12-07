import React from 'react';
import { ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing: React.FC = () => {
  return (
    <section className="bg-brand-black py-24 px-4 md:px-8 text-white rounded-t-[3rem] md:rounded-t-[5rem] mt-[-3rem] relative z-20">
      <div className="max-w-4xl mx-auto text-center">
        
        <div className="mb-16">
             <div className="w-16 h-16 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-6 border border-gray-700">
                 <ShieldCheck className="w-8 h-8 text-brand-yellow" />
             </div>
             <h2 className="text-3xl md:text-5xl font-bold mb-6">Pare de improvisar.<br/>Compre agora e escale em 2026!</h2>
             <p className="text-gray-400 max-w-xl mx-auto">Garanta acesso vitalício ao Checklist Estratégico e todos os bônus de implementação.</p>
        </div>

        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-gray-900 border border-gray-800 p-10 md:p-14 rounded-[2.5rem] shadow-2xl relative overflow-hidden max-w-2xl mx-auto"
        >
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-yellow/10 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
                <div className="text-gray-500 line-through text-xl font-medium mb-2">R$ 97,90 *</div>
                <div className="text-brand-yellow text-sm font-bold tracking-wider uppercase mb-4">Por Apenas</div>
                
                <div className="text-7xl font-bold text-white mb-2 tracking-tighter">
                    R$ 14,90<span className="text-2xl text-brand-yellow">*</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-10">Parcelado em até 2 vezes</p>

                <button className="w-full py-5 bg-brand-yellow text-black rounded-full font-bold text-lg hover:bg-white transition-colors mb-8 shadow-[0_0_20px_rgba(255,208,102,0.3)] hover:shadow-[0_0_30px_rgba(255,208,102,0.5)]">
                    Escalar Meu SaaS Agora
                </button>

                <div className="space-y-3 text-left max-w-sm mx-auto">
                    {[
                        "Checklist validado por líderes SaaS",
                        "Garantia de organização total",
                        "Acesso vitalício às versões atualizadas"
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                            <Check className="w-4 h-4 text-brand-yellow mt-0.5 shrink-0" />
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
                
                <p className="text-[10px] text-gray-600 mt-8 uppercase tracking-widest">Pagamento 100% Seguro</p>
            </div>
        </motion.div>
        
        {/* 7 Day Guarantee Badge */}
        <div className="mt-16 flex flex-col items-center">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-6 rounded-2xl flex items-center gap-4 max-w-md">
                <div className="bg-green-500/20 p-3 rounded-full text-green-400">
                    <ShieldCheck size={24} />
                </div>
                <div className="text-left">
                    <h4 className="font-bold text-white">Garantia de 7 dias</h4>
                    <p className="text-xs text-gray-400">Seu dinheiro de volta sem perguntas até 7 dias após a compra.</p>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;