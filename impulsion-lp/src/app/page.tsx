import Head from "next/head";
import { Hero } from "@/components/sections/Hero";
import { Benefits } from "@/components/sections/Benefits";
import { TrustCarousel } from "@/components/sections/Trust";
import { ContactForm } from "@/components/sections/Contact";
import { Services } from "@/components/sections/Services";

// --- 1. Centralized Data (from Copy) ---
const pageData = {
  metadata: {
    title: "Impulsion | Domine o Google e Atraia Clientes",
    description: "Descubra como seu negócio pode dominar o Google e atrair clientes todos os dias, sem depender de anúncios pagos. Agende seu diagnóstico gratuito.",
    canonical: "https://impulsion.com.br", // Replace with real domain
    ogImage: "https://impulsion.com.br/og-image.jpg" // Replace with real image
  },
  hero: {
    headline: "Domine o Google e atraia clientes todos os dias",
    subheadline: "Descubra como seu negócio pode crescer sem depender exclusivamente de anúncios pagos.",
    cta: "AGENDAR DIAGNÓSTICO GRATUITO"
  },
  benefits: {
    title: "Por que sua empresa precisa estar no Google?",
    stats: [
      { percentage: "97%", description: "dos consumidores pesquisam online antes de comprar localmente", detail: "Se o seu negócio não aparece, você entrega clientes para a concorrência." },
      { percentage: "76%", description: "das buscas locais resultam em visita em 24h", detail: "Estar visível pode ser a diferença entre loja vazia ou cheia." },
      { percentage: "88%", description: "confiam mais em avaliações online do que indicações", detail: "Um perfil otimizado gera credibilidade instantânea." },
      { percentage: "100%", description: "dos resultados são rastreáveis", detail: "Saiba exatamente quem encontrou, ligou ou traçou rota." }
    ],
    cta: "QUERO MINHA EMPRESA NO GOOGLE"
  },
  trust: {
    title: "Empresas que confiaram na gente",
    subtitle: "Parceiros que transformaram sua presença digital com nossa expertise",
    partners: [
      { name: "Partner A", logo: "/logos/partner-a.png" },
      { name: "Partner B", logo: "/logos/partner-b.png" },
      { name: "Partner C", logo: "/logos/partner-c.png" },
      { name: "Partner D", logo: "/logos/partner-d.png" },
      { name: "Partner E", logo: "/logos/partner-e.png" },
      { name: "Partner F", logo: "/logos/partner-f.png" },
    ]
  },
  services: {
    title: "Como Podemos Ajudar",
    subtitle: "Somos especialistas em:",
    items: [
      { title: "Google Meu Negócio", description: "Otimização profissional para destacar sua empresa no mapa e na busca." },
      { title: "SEO Local", description: "Técnicas para aparecer nas buscas da sua cidade ou bairro." },
      { title: "Avaliações e Reputação", description: "Estratégias para conquistar avaliações reais e positivas." },
      { title: "Tráfego Pago", description: "Campanhas otimizadas para maximizar seu ROI e vendas." }
    ]
  }
};

export const metadata = {
  title: pageData.metadata.title,
  description: pageData.metadata.description,
  openGraph: {
    title: pageData.metadata.title,
    description: pageData.metadata.description,
    url: pageData.metadata.canonical,
    images: [
      {
        url: pageData.metadata.ogImage,
        width: 1200,
        height: 630,
        alt: "Impulsion Landing Page",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  alternates: {
    canonical: pageData.metadata.canonical,
  }
};

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-bg-0 text-text-1 font-body selection:bg-primary selection:text-black scroll-smooth">
      <Hero
        headline={pageData.hero.headline}
        subheadline={pageData.hero.subheadline}
        ctaText={pageData.hero.cta}
        scrollToId="benefits"
      />

      <Benefits
        title={pageData.benefits.title}
        stats={pageData.benefits.stats}
        ctaText={pageData.benefits.cta}
        scrollToId="contact"
      />

      <TrustCarousel
        title={pageData.trust.title}
        subtitle={pageData.trust.subtitle}
        partners={pageData.trust.partners}
      />

      <Services
        title={pageData.services.title}
        subtitle={pageData.services.subtitle}
        services={pageData.services.items}
      />

      <ContactForm />

      {/* Sticky Mobile CTA could be added here if needed, but the floating nature of the layout often makes standard buttons sufficient. */}
    </main>
  );
}
