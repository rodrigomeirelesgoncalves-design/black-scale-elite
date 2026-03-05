import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />

      <div className="relative z-10 container max-w-5xl px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="inline-block font-body text-xs tracking-[0.5em] text-primary uppercase mb-6">
            Black Scale Agency
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] mb-8 text-gradient-gold"
        >
          POR QUE O MERCADO TRADICIONAL ESTÁ MORRENDO
          <span className="block text-foreground mt-2">(E COMO NÓS OPERAMOS).</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-body text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Enquanto agências medíocres perseguem curtidas e métricas de vaidade, a Black Scale executa
          manobras de guerra para sequestrar a atenção do seu mercado e convertê-la em{" "}
          <span className="text-primary font-semibold">lucro líquido</span>. Nós não somos uma agência de social media.
          Somos uma célula de performance subterrânea.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Button variant="tactical" size="xl" className="animate-pulse-gold">
            Solicitar Diagnóstico Estratégico
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px line-gold" />
    </section>
  );
};

export default HeroSection;
