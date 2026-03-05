import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pillars = [
  {
    title: "Varredura Neural",
    text: "Não olhamos apenas dados demográficos. Fazemos um diagnóstico subatômico da psicografia do seu público. Descobrimos o que eles temem, o que desejam e como fazê-los agir por instinto.",
  },
  {
    title: "Arquitetura de Conversão",
    text: "Sua oferta atual provavelmente é fraca. Nós a destruímos e a reconstruímos como uma Oferta Irresistível (Grand Slam). Transformamos seu serviço em algo que seria um erro o cliente não comprar — e criamos uma rede OMNICHANNEL na maior rede de pesquisa online para alcançar o máximo de pessoas.",
  },
  {
    title: "Execução Blitz",
    text: "O tempo é o inimigo. Implementamos protocolos de ação em blocos de 24h e 48h. Enquanto a concorrência faz reuniões de planejamento, nós já estamos colhendo os leads.",
  },
];

const MechanismSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper className="bg-gradient-dark">
      <div className="container max-w-5xl px-6">
        <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4">
          02 — Mecanismo Único
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-4">
          Engenharia de Dominação Digital.
        </h2>
        <p className="font-body text-muted-foreground text-lg mb-16 max-w-2xl">
          Sistema de Escala Black Scale™ — dividido em três núcleos de ataque:
        </p>

        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="border border-border bg-card p-8 hover:border-primary/50 transition-colors duration-500 group"
            >
              <span className="font-display text-6xl text-primary/20 group-hover:text-primary/40 transition-colors duration-500">
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl text-foreground mt-4 mb-4">{pillar.title}</h3>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default MechanismSection;
