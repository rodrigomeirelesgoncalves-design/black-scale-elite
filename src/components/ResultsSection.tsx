import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import googleResults from "@/assets/google-results.png";

const ResultsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper>
      <div className="container max-w-5xl px-6">
        <div className="text-center mb-12">
          <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4">
            Dados Reais — Google Search Console
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-4">
            Os números não mentem.
          </h2>
          <p className="font-body text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Mais de 1 bilhão de impressões e 109 milhões de clicks gerados para nossos clientes. 
            Isso não é teoria — é execução documentada.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="relative border border-border bg-card p-2 sm:p-4"
        >
          <div className="absolute -inset-px bg-gradient-to-b from-primary/20 via-transparent to-transparent pointer-events-none" />
          <img
            src={googleResults}
            alt="Google Search Console — 1.13B impressões, 109M clicks, 9.7% CTR"
            className="w-full h-auto rounded-sm"
          />
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { value: "109M", label: "Total de Clicks" },
            { value: "1.13B", label: "Total de Impressões" },
            { value: "9.7%", label: "CTR Médio" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
              className="text-center py-4 border border-border bg-card"
            >
              <div className="font-display text-2xl sm:text-3xl text-gradient-gold">
                {stat.value}
              </div>
              <div className="font-body text-[10px] sm:text-xs text-muted-foreground mt-1 tracking-wider uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ResultsSection;
