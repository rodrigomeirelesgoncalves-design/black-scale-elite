import SectionWrapper from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

const CTASection = () => {
  return (
    <SectionWrapper>
      <div className="container max-w-4xl px-6 text-center">
        <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4">
          05 — Filtro de Exclusividade
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-8">
          Apenas 10 vagas por trimestre.
        </h2>
        <div className="max-w-3xl mx-auto space-y-6 font-body text-muted-foreground text-base sm:text-lg leading-relaxed mb-12">
          <p>
            A Black Scale não aceita qualquer um. Só trabalhamos com executores que possuem uma
            oferta real e sede de resultado. Para manter a precisão cirúrgica de nossa entrega,
            limitamos nossa entrada a{" "}
            <span className="text-primary font-bold">10 novos parceiros a cada 3 meses.</span>
          </p>
          <p className="text-foreground text-xl font-medium">
            Você está pronto para parar de tentar e começar a dominar?
          </p>
        </div>

        <Button variant="tactical" size="xl" className="animate-pulse-gold mb-6">
          Solicitar Diagnóstico Estratégico
        </Button>

        <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs tracking-wider uppercase">
          <Lock className="w-3 h-3" />
          <span>Sujeito à aprovação de perfil</span>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CTASection;
