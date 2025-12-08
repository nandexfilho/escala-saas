import React from 'react';
import { Target, TrendingUp, FileText, Globe, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface DeliverableCardProps {
    index: number;
    title: string;
    desc: string;
    icon: any;
}

const DeliverableCard: React.FC<DeliverableCardProps> = ({ 
    index, 
    title, 
    desc, 
    icon: Icon 
}) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="sticky bg-white p-8 md:p-12 rounded-3xl border border-gray-200 shadow-xl mb-6 flex flex-col md:flex-row gap-8 items-start md:items-center"
            style={{ 
                top: 100 + (index * 20), // Stacking offset
                zIndex: index 
            }}
        >
            <div className="w-16 h-16 bg-brand-cream rounded-2xl flex items-center justify-center flex-shrink-0">
                <Icon size={32} className="text-brand-black" />
            </div>
            <div>
                <h3 className="text-2xl font-bold text-brand-black mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{desc}</p>
            </div>
            <div className="ml-auto hidden md:block opacity-20 text-6xl font-bold text-gray-300">
                0{index + 1}
            </div>
        </motion.div>
    );
};

const Deliverables: React.FC = () => {
  const items = [
      {
          title: "Alinhamento de modelo de negócios SaaS",
          desc: "Definição clara de OKRs e KPIs para tração de MRR. Saiba exatamente quais métricas perseguir.",
          icon: Target
      },
      {
          title: "Insights de planejamento estratégico para 2026",
          desc: "Roadmap completo, definição de responsáveis e rituais mensais para garantir a execução.",
          icon: TrendingUp
      },
      {
          title: "Como construir seus templates",
          desc: "Modelos prontos para rastrear resultados e ajustar rotas em tempo real. Pare de criar planilhas do zero.",
          icon: FileText
      },
      {
          title: "Metodologia inglesa que organiza escalas",
          desc: "Estrutura testada e validada de SaaS B2B para escala explícita e sustentável.",
          icon: Globe
      }
  ];

  return (
    <section className="py-24 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">O que você receberá</h2>
            <div className="w-20 h-1 bg-brand-yellow mx-auto rounded-full"></div>
        </div>

        <div className="relative pb-20">
            {items.map((item, index) => (
                <DeliverableCard 
                    key={index}
                    index={index}
                    title={item.title}
                    desc={item.desc}
                    icon={item.icon}
                />
            ))}
        </div>
        
        <div className="text-center mt-8">
            <p className="text-gray-500 italic">E muito mais...</p>
        </div>
    </section>
  );
};

export default Deliverables;