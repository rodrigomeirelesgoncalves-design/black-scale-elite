import SectionWrapper from "@/components/SectionWrapper";
import { Shield } from "lucide-react";

const GuaranteeSection = () => {
  return (
    <SectionWrapper className="bg-gradient-dark">
      <div className="container max-w-4xl px-6 text-center">
        <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4">
          04 — Garantia de Extinção de Risco
        </span>

        <Shield className="w-16 h-16 text-primary mx-auto mb-6 opacity-60" />

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-8">
          Se você não lucrar, eu não recebo.
        </h2>

        <div className="max-w-3xl mx-auto space-y-6 font-body text-muted-foreground text-base sm:text-lg leading-relaxed">
          <p className="text-foreground text-xl font-medium">
            Eu retiro todo o peso das suas costas e coloco nas minhas.
          </p>
          <p>
            Se em 30 dias de operação você não enxergar um sistema de aquisição rodando e gerando
            leads qualificados, eu devolvo{" "}
            <span className="text-primary font-bold">100% do seu investimento.</span>
          </p>
          <p>
            E mais — se em 30 dias a Black Scale não gerar pelo menos 1 a 5 clientes novos, nós
            trabalhamos até 90 dias, sem cobrar nada, até você começar a vender. Sem perguntas. E
            você ainda fica com toda a estrutura e ativos construídos no período.
          </p>
          <p className="text-foreground font-semibold text-xl pt-4 border-t border-border">
            O risco é meu. A vitória é sua.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default GuaranteeSection;
