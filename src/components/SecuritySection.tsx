import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "1.3B+", label: "Impressões no Google" },
  { value: "109M+", label: "Clicks gerados" },
  { value: "R$8M+", label: "Faturamento para clientes" },
  { value: "12K+", label: "Empresas milionárias analisadas" },
];

const SecuritySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper>
      <div className="container max-w-4xl px-6">
        <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4">
          03 — Reframe da Segurança
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-8">
          Eficiência sobre Burocracia.
        </h2>
        <div className="space-y-6 font-body text-muted-foreground text-base sm:text-lg leading-relaxed mb-16">
          <p>
            Nossa estrutura é enxuta por design. Não gastamos seu dinheiro com sedes suntuosas ou
            equipes inchadas — focamos em gerar um exército de IAs Especialistas em resolver
            problemas específicos, criando uma agência de alto desempenho com precisão cirúrgica.
          </p>
          <p>
            Todo nosso capital intelectual e financeiro é alocado em uma única métrica:{" "}
            <span className="text-primary font-bold">O SEU ROI.</span> A Black Scale é uma
            inteligência estratégica pura. Operamos via células operacionais focadas em execução,
            não em burocracia.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center py-6 border border-border bg-card"
            >
              <div className="font-display text-3xl sm:text-4xl text-gradient-gold">
                {stat.value}
              </div>
              <div className="font-body text-xs text-muted-foreground mt-2 tracking-wider uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="font-body text-muted-foreground text-sm mt-10 border-l-2 border-primary pl-6">
          Se você busca segurança em pilhas de papéis e CNPJs antigos, contrate uma agência de 1990.
          Se busca dominância de mercado no século XXI, você está no lugar certo.
        </p>
      </div>
    </SectionWrapper>
  );
};

export default SecuritySection;
