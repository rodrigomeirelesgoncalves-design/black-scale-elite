import SectionWrapper from "@/components/SectionWrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Star, TrendingUp, Users, DollarSign } from "lucide-react";

import portfolioValeria from "@/assets/portfolio-dravalerialuiza.png";
import portfolioLizandra from "@/assets/portfolio-dralizandrafernandes.png";
import portfolioAcclinique from "@/assets/portfolio-acclinique.png";
import portfolioDraJoseane from "@/assets/portfolio-drajoseane.png";

const portfolioItems = [
  {
    name: "Dra. Valéria Luiza",
    niche: "Harmonização Facial & Odontologia",
    url: "https://bit.ly/dravalerialuiza",
    image: portfolioValeria,
  },
  {
    name: "Dra. Lizandra Fernandes",
    niche: "Dermatologia",
    url: "https://bit.ly/dralizandrafernandes",
    image: portfolioLizandra,
  },
  {
    name: "A|C Clinique",
    niche: "Harmonização Facial & Estética",
    url: "https://bit.ly/acclinique",
    image: portfolioAcclinique,
  },
  {
    name: "Dra. Joseane Souza",
    niche: "Neuropsicoterapia",
    url: "https://bit.ly/46H2oEa",
    image: portfolioDraJoseane,
  },
];

const testimonials = [
  {
    name: "Dr. Ricardo Mendes",
    role: "Cirurgião Plástico — SP",
    text: "Em 45 dias a Black Scale triplicou meus agendamentos. Saí de 12 procedimentos/mês para 38. O ROI foi absurdo.",
    stars: 5,
    metric: "+216% agendamentos",
    icon: TrendingUp,
  },
  {
    name: "Marina Cavalcanti",
    role: "CEO — Rede de Clínicas Estéticas",
    text: "Tentei 3 agências antes. A Black Scale foi a única que entregou resultado real. Em 60 dias já tínhamos fila de espera.",
    stars: 5,
    metric: "R$420K em 90 dias",
    icon: DollarSign,
  },
  {
    name: "Dr. Felipe Augusto",
    role: "Ortodontista — MG",
    text: "A estratégia omnichannel deles colocou minha clínica no topo do Google em menos de 30 dias. Nunca vi nada igual.",
    stars: 5,
    metric: "#1 no Google local",
    icon: Star,
  },
  {
    name: "Camila Rodrigues",
    role: "Proprietária — Studio de Estética",
    text: "De 0 a 147 leads qualificados no primeiro mês. A Black Scale não promete — executa. Meu faturamento dobrou.",
    stars: 5,
    metric: "147 leads/mês",
    icon: Users,
  },
];

const SocialProofSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper className="bg-gradient-dark">
      <div className="container max-w-6xl px-6">
        <span className="font-body text-xs tracking-[0.4em] text-primary uppercase block mb-4 text-center">
          Operações Executadas
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-gradient-gold mb-4 text-center">
          Resultados que falam sozinhos.
        </h2>
        <p className="font-body text-muted-foreground text-center text-base sm:text-lg max-w-2xl mx-auto mb-16">
          Projetos reais. Clientes reais. Resultados que você pode verificar agora.
        </p>

        {/* Portfolio Thumbnails */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {portfolioItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={`Projeto ${item.name}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-lg text-foreground">{item.name}</h3>
                    <p className="font-body text-xs text-muted-foreground tracking-wider uppercase">
                      {item.niche}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.12 }}
              className="border border-border bg-card p-6 relative"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <t.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-0.5">
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <Star key={s} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="font-body text-[10px] tracking-[0.3em] text-primary uppercase font-bold">
                    {t.metric}
                  </span>
                </div>
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 italic">
                "{t.text}"
              </p>
              <div>
                <span className="font-display text-sm text-foreground">{t.name}</span>
                <span className="font-body text-xs text-muted-foreground ml-2">— {t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SocialProofSection;
