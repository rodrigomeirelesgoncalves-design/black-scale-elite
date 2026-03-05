import SectionWrapper from "@/components/SectionWrapper";

const RuptureSection = () => {
  return (
    <SectionWrapper>
      <div className="container max-w-4xl px-6">
        <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4">
          01 — A Ruptura
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-8">
          O Teatro do Marketing acabou.
        </h2>
        <div className="space-y-6 font-body text-muted-foreground text-base sm:text-lg leading-relaxed">
          <p>
            Você já percebeu. Agências "bonitinhas" com escritórios luxuosos e feeds coloridos
            entregam tudo, menos o que importa:{" "}
            <span className="text-foreground font-semibold">dinheiro no bolso.</span>
          </p>
          <p>
            A Black Scale não investe em autoexposição. Nossas redes sociais são privadas porque
            nossa energia está 100% alocada no campo de batalha dos nossos clientes. Nós operamos
            nas sombras para que seus resultados brilhem no extrato bancário.
          </p>
          <p className="text-foreground font-medium border-l-2 border-primary pl-6 py-2">
            Se você quer um "parceiro de marketing", procure um estagiário. Se você quer um
            Executor, continue lendo.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RuptureSection;
