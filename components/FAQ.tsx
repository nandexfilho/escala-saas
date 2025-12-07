import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-b border-gray-200"
        >
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
            >
                <span className="font-bold text-brand-black text-lg group-hover:text-gray-600 transition-colors">{question}</span>
                <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-180 bg-brand-yellow text-black' : 'text-gray-400'}`}>
                    <ChevronDown size={18} />
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="text-base text-gray-600 pb-6 pr-8 leading-relaxed">{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

const FAQ: React.FC = () => {
  return (
    <section className="bg-brand-cream py-24 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        
        <h2 className="text-center text-3xl md:text-4xl font-bold text-brand-black mb-16">Perguntas frequentes</h2>

        <div className="space-y-2">
            <FAQItem 
                question="Para quem é esse produto?" 
                answer="Este produto é ideal para fundadores, gestores e diretores de empresas SaaS B2B que desejam implementar uma estrutura validada de crescimento, ganhar previsibilidade de receita e organizar seus processos para escalar em 2026."
            />
            <FAQItem 
                question="Como funciona o 'Prazo de Garantia'?" 
                answer="Oferecemos uma garantia incondicional de 7 dias. Você pode comprar, acessar todo o material, baixar os templates e assistir às aulas. Se por qualquer motivo sentir que não é para você, basta nos enviar um e-mail e devolveremos 100% do seu investimento, sem perguntas."
            />
            <FAQItem 
                question="Como acessar a previsão?" 
                answer="Imediatamente após a aprovação do pagamento, você receberá um e-mail com seus dados de acesso à nossa área de membros exclusiva. Lá você encontrará todo o conteúdo, planilhas e templates prontos para uso."
            />
            <FAQItem 
                question="Como faço para comprar?" 
                answer="É simples. Basta clicar no botão 'Escalar Agora' (ou 'Escalar Meu SaaS Agora'), preencher seus dados na página de checkout seguro e escolher a forma de pagamento (Cartão de Crédito ou PIX). O acesso é liberado instantaneamente."
            />
        </div>

      </div>
    </section>
  );
};

export default FAQ;