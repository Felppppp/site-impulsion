"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// --- Helper Components & Strings ---

const CODE_TRUST_OPT_1 = `<div className="bg-bg-0 p-8 rounded-3xl border border-border-1">...</div>`;
const CODE_TRUST_OPT_2 = `<div className="bg-bg-0 py-12 rounded-3xl border border-border-1 overflow-hidden relative">...</div>`;

const CODE_CONTACT_OPT_1 = `
<div className="bg-white p-8 md:p-12 rounded-3xl border border-border-1 grid md:grid-cols-2 gap-12 text-black">
    <div className="space-y-6">
        <h3 className="text-4xl font-heading font-bold tracking-tight">Title</h3>
        <p className="text-gray-600 text-lg">Subtitle...</p>
        <div className="space-y-2 text-gray-500"><p>Details</p></div>
    </div>
    <div className="space-y-4">
        <Input placeholder="Nome" className="bg-gray-50 border-gray-200 text-black" />
        <Input placeholder="E-mail" className="bg-gray-50 border-gray-200 text-black" />
        <textarea className="w-full h-32 bg-gray-50 border border-gray-200 rounded-lg p-3 text-black" />
        <Button className="w-full bg-black text-white hover:bg-gray-800">Enviar</Button>
    </div>
</div>
`;

const CODE_CONTACT_OPT_2 = `
<div className="bg-bg-1 py-16 px-4 rounded-3xl border border-border-1 relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-full bg-primary/20 blur-[100px] rounded-full user-select-none pointer-events-none"></div>
    <div className="relative z-10 max-w-xl mx-auto">
        <Card variant="glass" className="p-8 md:p-10 border-white/10 backdrop-blur-xl">
             {/* Content */}
             <Button variant="primary" className="w-full shadow-glow-primary">Action</Button>
        </Card>
    </div>
</div>
`;

function SectionWrapper({ title, code, children }: { title: string, code?: string, children: React.ReactNode }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!code) return;
        navigator.clipboard.writeText(code.trim());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border-1 pb-2">
                <h3 className="text-xl text-primary font-mono">{title}</h3>
                {code && (
                    <button
                        onClick={handleCopy}
                        className="text-xs flex items-center gap-2 px-3 py-1 rounded-full border border-border-1 hover:bg-bg-2 transition-colors text-text-2 hover:text-white"
                    >
                        {copied ? (
                            <>
                                <span className="text-primary">âœ“ Copied</span>
                            </>
                        ) : (
                            <>
                                <span>ðŸ“‹ Copy Style</span>
                            </>
                        )}
                    </button>
                )}
            </div>
            {children}
        </div>
    );
}

const SERVICES_DATA = [
    { id: 1, title: "Google Meu Negócio", subtitle: "Otimização de Perfil", desc: "Sua empresa em destaque no mapa e na busca local com ficha técnica completa.", tags: ["Maps", "Visibilidade"] },
    { id: 2, title: "SEO Local", subtitle: "Busca Orgânica", desc: "Estratégias para aparecer organicamente quando seus clientes pesquisam.", tags: ["Ranking", "Lead Qualificado"] },
    { id: 3, title: "Tráfego Pago", subtitle: "Ads & Performance", desc: "Campanhas otimizadas para maximizar seu retorno sobre o investimento.", tags: ["Ads", "Conversão"] },
    { id: 4, title: "Gestão de Reviews", subtitle: "Reputação Online", desc: "Transforme avaliações em uma poderosa ferramenta de vendas.", tags: ["Prova Social", "Credibilidade"] }
];

export default function DesignLabPage() {
    const [primaryColor, setPrimaryColor] = useState("#2DFF6F");
    const [activeService1, setActiveService1] = useState(0);
    const [activeService2, setActiveService2] = useState<number | null>(0);
    const [activeService3, setActiveService3] = useState(0);

    return (
        <main
            className="min-h-screen bg-bg-1 text-text-1 p-8 md:p-12 font-body selection:bg-primary selection:text-black pb-32"
            style={{ "--color-primary": primaryColor } as React.CSSProperties}
        >
            {/* --- Theme Control Panel --- */}
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-bg-0/90 backdrop-blur-md border border-border-1 rounded-full px-6 py-3 shadow-2xl flex items-center gap-4"
            >
                <span className="text-sm font-medium text-white">Theme Color:</span>
                <div className="flex items-center gap-2">
                    <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-8 h-8 rounded-full cursor-pointer bg-transparent border-none p-0 overflow-hidden"
                    />
                    <span className="font-mono text-xs text-text-2 uppercase">{primaryColor}</span>
                </div>
                <div className="h-4 w-px bg-border-1 mx-2"></div>
                <button
                    onClick={() => setPrimaryColor("#2DFF6F")}
                    className="text-xs text-text-2 hover:text-primary transition-colors"
                >
                    Reset
                </button>
            </motion.div>

            <div className="max-w-7xl mx-auto space-y-16">

                {/* Header */}
                <div className="space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-medium tracking-tight text-white"
                    >
                        Design Lab <span style={{ color: 'var(--color-primary)' }}>.</span>
                    </motion.h1>
                    <p className="text-text-2 text-lg">
                        Um playground para testar componentes, cores e tipografia do sistema de design Impulsi.On.
                    </p>
                </div>

                {/* Colors Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-heading text-text-1 border-b border-border-1 pb-2">Cores da Marca</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {/* Dynamic Primary Color Display */}
                        <div className="space-y-2">
                            <div className="h-24 rounded-lg shadow-glow-primary transition-colors duration-300" style={{ backgroundColor: 'var(--color-primary)' }}></div>
                            <p className="text-sm font-mono text-text-3">Current Primary</p>
                        </div>
                        <div className="space-y-2">
                            <div className="h-24 rounded-lg bg-bg-0 border border-border-1"></div>
                            <p className="text-sm font-mono text-text-3">bg-0 (#000000)</p>
                        </div>
                        <div className="space-y-2">
                            <div className="h-24 rounded-lg bg-bg-1 border border-border-1"></div>
                            <p className="text-sm font-mono text-text-3">bg-1 (#0A2F1E)</p>
                        </div>
                        <div className="space-y-2">
                            <div className="h-24 rounded-lg bg-bg-2 border border-border-1"></div>
                            <p className="text-sm font-mono text-text-3">bg-2 (#0E3B26)</p>
                        </div>
                    </div>
                </section>

                {/* Buttons Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-heading text-text-1 border-b border-border-1 pb-2">BotÃµes</h2>
                    <div className="flex flex-wrap gap-4 items-center">
                        <Button variant="primary">Primary Button</Button>
                        <Button variant="outline">Outline Button</Button>
                        <Button variant="ghost">Ghost Button</Button>
                        <Button variant="primary" disabled>Disabled</Button>
                        <Button variant="primary" size="sm">Small</Button>
                        <Button variant="primary" size="lg">Large</Button>
                    </div>
                </section>

                {/* Cards Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-heading text-text-1 border-b border-border-1 pb-2">Cards</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card variant="glass" className="p-6">
                            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>Glass Card</h3>
                            <p className="text-text-2">Este Ã© um card com efeito glassmorphism padrÃ£o do sistema.</p>
                        </Card>
                        <Card variant="solid" className="p-6">
                            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>Solid Card</h3>
                            <p className="text-text-2">Este Ã© um card sÃ³lido com fundo mais escuro.</p>
                        </Card>
                        <Card variant="premium" className="p-6">
                            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>Premium Card</h3>
                            <p className="text-text-2">Este card Ã© usado para destaque, com bordas e brilho sutis.</p>
                        </Card>
                        <Card variant="outline" className="p-6">
                            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>Outline Card</h3>
                            <p className="text-text-2">Card com apenas borda, minimalista.</p>
                        </Card>
                    </div>
                </section>

                {/* Typography Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-heading text-text-1 border-b border-border-1 pb-2">Tipografia</h2>
                    <div className="space-y-4">
                        <h1 className="text-6xl font-heading font-bold text-white">Heading 1 - Space Grotesk</h1>
                        <h2 className="text-5xl font-heading font-medium text-white">Heading 2 - Space Grotesk</h2>
                        <h3 className="text-4xl font-heading font-medium text-white">Heading 3 - Space Grotesk</h3>
                        <p className="text-xl text-text-2 font-body">Body Large - Inter: O texto do corpo deve ser legÃ­vel e com bom contraste.</p>
                        <p className="text-base text-text-2 font-body">Body Regular - Inter: O texto padrÃ£o para parÃ¡grafos longos.</p>
                        <p className="text-sm text-text-3 font-body">Body Small - Inter: Usado para legendas e detalhes.</p>
                    </div>
                </section>

                {/* Inputs Section */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-heading text-text-1 border-b border-border-1 pb-2">Inputs & Forms</h2>
                    <div className="max-w-md space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-2">Nome Completo</label>
                            <Input placeholder="Digite seu nome..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-2">E-mail Corporativo</label>
                            <Input type="email" placeholder="seu@email.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-text-2">Mensagem</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-bg-2 px-3 py-2 text-sm ring-offset-bg-0 placeholder:text-text-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-text-1"
                                placeholder="Como podemos ajudar?"
                            />
                        </div>
                        <Button className="w-full">Enviar Mensagem</Button>
                    </div>
                </section>

                {/* Animation Test */}
                <section className="space-y-6 pb-20">
                    <h2 className="text-2xl font-heading text-text-1 border-b border-border-1 pb-2">AnimaÃ§Ãµes</h2>
                    <div className="flex gap-8">
                        <div className="animate-pulse w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center border border-primary">
                            <span className="text-primary font-bold">Pulse</span>
                        </div>
                        <div className="w-full h-12 overflow-hidden bg-bg-2 rounded-lg border border-border-1 relative flex items-center">
                            <div className="animate-marquee whitespace-nowrap absolute">
                                <span className="mx-4 text-primary">MARQUEE TEST</span>
                                <span className="mx-4 text-white">SCROLLING TEXT</span>
                                <span className="mx-4 text-primary">MARQUEE TEST</span>
                                <span className="mx-4 text-white">SCROLLING TEXT</span>
                                <span className="mx-4 text-primary">MARQUEE TEST</span>
                                <span className="mx-4 text-white">SCROLLING TEXT</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- Trust Section Options --- */}
                <section className="space-y-12 pb-20 border-t border-border-1 pt-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-heading text-text-1">OpÃ§Ãµes de SeÃ§Ã£o de ConfianÃ§a (Trust)</h2>
                        <p className="text-text-2">Quatro variaÃ§Ãµes de design para exibir logos de parceiros/clientes.</p>
                    </div>

                    <SectionWrapper title="Option 1: Minimalist Grid (Clean & Static)" code={CODE_TRUST_OPT_1}>
                        <div className="bg-bg-0 p-8 rounded-3xl border border-border-1">
                            <div className="text-center mb-10">
                                <h3 className="text-2xl font-medium text-white mb-2">Empresas que confiam</h3>
                                <p className="text-text-3">Parceiros estratÃ©gicos</p>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                    <div key={i} className="h-24 flex items-center justify-center bg-bg-2/30 rounded-xl border border-border-1 hover:border-primary/30 hover:bg-bg-2/50 transition-all cursor-default group">
                                        <span className="text-xl font-bold text-text-3 group-hover:text-white transition-colors">LOGO {i}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 2: Dual Infinite Marquee (Dynamic)" code={CODE_TRUST_OPT_2}>
                        <div className="bg-bg-0 py-12 rounded-3xl border border-border-1 overflow-hidden relative">
                            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg-0 to-transparent z-10"></div>
                            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg-0 to-transparent z-10"></div>

                            <div className="text-center mb-10 relative z-20">
                                <h3 className="text-2xl font-medium text-white">Nossos Parceiros</h3>
                            </div>

                            <div className="flex gap-8 animate-marquee whitespace-nowrap mb-8 opacity-60 hover:opacity-100 transition-opacity duration-500">
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                    <span key={i} className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/40 mx-8">PARTNER {i}</span>
                                ))}
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                    <span key={`dup-${i}`} className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/40 mx-8">PARTNER {i}</span>
                                ))}
                            </div>
                            <div className="flex gap-8 animate-marquee whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity duration-500" style={{ animationDirection: 'reverse' }}>
                                {[9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
                                    <span key={i} className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/40 mx-8">PARTNER {i}</span>
                                ))}
                                {[9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
                                    <span key={`dup-${i}`} className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/40 mx-8">PARTNER {i}</span>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 3: Glass Cards (Premium)">
                        <div className="bg-gradient-to-b from-bg-1 to-bg-0 p-12 rounded-3xl border border-border-1">
                            <div className="text-center mb-12">
                                <h3 className="text-3xl font-heading text-white mb-2">LÃ­deres de Mercado</h3>
                                <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                            </div>
                            <div className="flex flex-wrap justify-center gap-6">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <div key={i} className="w-40 h-40 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center shadow-lg hover:-translate-y-2 hover:shadow-primary/20 hover:border-primary/30 transition-all duration-300">
                                        <div className="text-center">
                                            <div className="w-12 h-12 bg-white/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                                                <span className="text-primary font-bold">{i}</span>
                                            </div>
                                            <span className="text-sm font-medium text-white/80">Brand {i}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 4: Interactive Wall (Spotlight)">
                        <div className="bg-black p-12 rounded-3xl border border-border-1 group/wall">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                    <div key={i} className="h-32 border border-white/5 flex items-center justify-center bg-bg-0 hover:bg-bg-1/50 hover:border-primary/50 transition-all duration-500 group/item relative overflow-hidden">
                                        <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover/item:translate-y-0 transition-transform duration-500"></div>
                                        <span className="text-2xl font-heading font-light text-text-3 group-hover/item:text-white group-hover/item:scale-110 transition-all relative z-10">
                                            CLIENT {i}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>

                </section>

                {/* --- Contact Form Options --- */}
                <section className="space-y-12 pb-20 border-t border-border-1 pt-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-heading text-text-1">OpÃ§Ãµes de SeÃ§Ã£o de Contato</h2>
                        <p className="text-text-2">Cinco variaÃ§Ãµes de formulÃ¡rio para conversÃ£o.</p>
                    </div>

                    <SectionWrapper title="Option 1: Minimalist Split (Clean)" code={CODE_CONTACT_OPT_1}>
                        <div className="bg-white p-8 md:p-12 rounded-3xl border border-border-1 grid md:grid-cols-2 gap-12 text-black">
                            <div className="space-y-6">
                                <h3 className="text-4xl font-heading font-bold tracking-tight">Vamos conversar sobre seu projeto?</h3>
                                <p className="text-gray-600 text-lg">Preencha o formulÃ¡rio e entraremos em contato em atÃ© 24 horas.</p>
                                <div className="space-y-2 text-gray-500">
                                    <p>ðŸ“ SÃ£o Paulo, SP</p>
                                    <p>âœ‰ï¸ contato@impuls.on</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <Input placeholder="Nome completo" className="bg-gray-50 border-gray-200 text-black placeholder:text-gray-400" />
                                <Input placeholder="E-mail corporativo" className="bg-gray-50 border-gray-200 text-black placeholder:text-gray-400" />
                                <textarea className="w-full h-32 bg-gray-50 border border-gray-200 rounded-lg p-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black" placeholder="Descreva seu desafio..." />
                                <Button className="w-full bg-black text-white hover:bg-gray-800">Enviar Mensagem</Button>
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 2: Centered Glass (Modern)" code={CODE_CONTACT_OPT_2}>
                        <div className="bg-bg-1 py-16 px-4 rounded-3xl border border-border-1 relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-full bg-primary/20 blur-[100px] rounded-full user-select-none pointer-events-none"></div>

                            <div className="relative z-10 max-w-xl mx-auto">
                                <Card variant="glass" className="p-8 md:p-10 border-white/10 backdrop-blur-xl">
                                    <div className="text-center mb-8">
                                        <h3 className="text-3xl font-heading text-white mb-2">Fale com um especialista</h3>
                                        <p className="text-text-2">Junte-se a mais de 500 empresas que transformaram seus resultados.</p>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input placeholder="Nome" />
                                            <Input placeholder="Empresa" />
                                        </div>
                                        <Input placeholder="E-mail" />
                                        <Button variant="primary" className="w-full shadow-glow-primary">Solicitar Consultoria</Button>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 3: High Tech (Horizontal)">
                        <div className="bg-black p-8 md:p-12 rounded-3xl border border-border-brand relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                                <div className="lg:w-1/2 space-y-6">
                                    <h3 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight">
                                        Pronto para <span className="text-primary">escalar</span> seus resultados?
                                    </h3>
                                    <div className="flex gap-4">
                                        <div className="flex -space-x-4">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-10 h-10 rounded-full bg-gray-800 border-2 border-black flex items-center justify-center text-xs">ðŸ‘¤</div>
                                            ))}
                                        </div>
                                        <p className="text-text-2 py-2">Junte-se a nossa comunidade</p>
                                    </div>
                                </div>
                                <div className="lg:w-1/2 w-full bg-bg-2/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                                    <div className="flex flex-col gap-4">
                                        <Input placeholder="Digite seu melhor e-mail..." className="bg-bg-0 border-white/10 h-12" />
                                        <Button variant="primary" className="w-full h-12">COMEÃ‡AR AGORA &rarr; </Button>
                                    </div>
                                    <p className="text-xs text-text-3 mt-4 text-center">Sem spam. Seus dados estÃ£o seguros.</p>
                                </div>
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 4: Floating Card (Overlap)">
                        <div className="bg-bg-0 rounded-3xl border border-border-1 overflow-hidden">
                            <div className="bg-gradient-to-r from-primary/80 to-primary h-48 flex items-center justify-center p-8 text-center text-black">
                                <h3 className="text-3xl font-bold max-w-lg">Transforme visitantes em clientes fiÃ©is.</h3>
                            </div>
                            <div className="px-4 pb-12">
                                <div className="max-w-2xl mx-auto -mt-12 bg-white rounded-2xl shadow-xl p-8 border border-white/20">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <label className="text-sm font-bold text-gray-700">Seus Dados</label>
                                            <Input placeholder="Nome" className="bg-gray-50 border-gray-200 text-black" />
                                            <Input placeholder="Telefone" className="bg-gray-50 border-gray-200 text-black" />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-sm font-bold text-gray-700">Seus Objetivos</label>
                                            <select className="flex h-10 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black">
                                                <option>Aumentar Vendas</option>
                                                <option>Gerar Leads</option>
                                                <option>Branding</option>
                                            </select>
                                            <Button className="w-full bg-primary text-black font-bold shadow-lg shadow-primary/30">ENVIAR PROPOSTA</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 5: Bold Typography (Impact)">
                        <div className="bg-bg-1 p-8 md:p-16 rounded-3xl border border-border-1 text-center space-y-8">
                            <h3 className="text-5xl md:text-7xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tighter uppercase">
                                Vamos construir <br /> o futuro.
                            </h3>
                            <div className="max-w-md mx-auto space-y-4">
                                <div className="relative">
                                    <Input
                                        placeholder="seu@email.com"
                                        className="h-16 rounded-full pl-8 pr-32 bg-white/5 border-white/10 text-lg text-white placeholder:text-white/30 focus:border-primary/50 focus:ring-primary/20 backdrop-blur-md transition-all"
                                    />
                                    <div className="absolute right-2 top-2 bottom-2">
                                        <Button size="sm" className="h-full rounded-full px-6">ENVIAR</Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SectionWrapper>

                </section>

                {/* --- Services Options --- */}
                <section className="space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-heading text-text-1">Opções de Seção de Serviços</h2>
                        <p className="text-text-2">Variações de lista/accordion para apresentar serviços.</p>
                    </div>

                    <SectionWrapper title="Option 1: Clean Minimalist (Light)">
                        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 text-black">
                            <div className="flex flex-col">
                                {SERVICES_DATA.map((item, index) => (
                                    <div
                                        key={item.id}
                                        className={`group border-b border-gray-100 last:border-0 transition-all duration-300 cursor-pointer ${activeService1 === index ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
                                        onClick={() => setActiveService1(index)}
                                    >
                                        <div className="p-6 md:p-10 flex flex-col md:flex-row gap-6 md:gap-12">
                                            <span className={`text-xl font-mono transition-colors ${activeService1 === index ? 'text-primary font-bold' : 'text-gray-300'}`}>0{item.id}</span>
                                            <div className="flex-1 space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <h3 className={`text-2xl md:text-3xl font-heading font-medium transition-colors ${activeService1 === index ? 'text-black' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                                        {item.title}
                                                    </h3>
                                                    <div className="hidden md:flex gap-2">
                                                        {item.tags.map(tag => (
                                                            <span key={tag} className="text-xs uppercase tracking-wider text-gray-400 border border-gray-100 px-2 py-1 rounded-full">{tag}</span>
                                                        ))}
                                                    </div>
                                                </div>

                                                <motion.div
                                                    initial={false}
                                                    animate={{ height: activeService1 === index ? "auto" : 0, opacity: activeService1 === index ? 1 : 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pt-2 pb-4">
                                                        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">{item.desc}</p>
                                                        <div className="pt-6">
                                                            <Button className="rounded-full px-8 bg-black text-white hover:bg-gray-800 transition-transform hover:scale-105">SAIBA MAIS</Button>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 2: Dark Tech (Interactive)">
                        <div className="bg-bg-1 rounded-3xl overflow-hidden border border-white/10 p-2">
                            {SERVICES_DATA.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`relative p-8 md:p-10 rounded-2xl transition-all duration-500 mb-2 last:mb-0 cursor-pointer group ${activeService2 === index ? 'bg-white/5 border border-white/10' : 'hover:bg-white/5 border border-transparent'}`}
                                    onClick={() => setActiveService2(index === activeService2 ? null : index)}
                                >
                                    {/* Active Indicator */}
                                    {activeService2 === index && (
                                        <motion.div layoutId="active" className="absolute left-0 top-10 bottom-10 w-1 bg-primary rounded-r-full shadow-[0_0_20px_rgba(45,255,111,0.5)]" />
                                    )}

                                    <div className="flex items-start md:items-center gap-8 pl-4">
                                        <span className={`text-sm md:text-base font-mono transition-colors ${activeService2 === index ? 'text-primary' : 'text-white/20'}`}>0{item.id}</span>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-center w-full">
                                                <h3 className={`text-2xl md:text-4xl font-heading font-bold transition-colors ${activeService2 === index ? 'text-white' : 'text-white/40 group-hover:text-white/80'}`}>
                                                    {item.title}
                                                </h3>
                                                <motion.span
                                                    animate={{ rotate: activeService2 === index ? 180 : 0 }}
                                                    className="text-white/40 group-hover:text-white"
                                                >
                                                    ↓
                                                </motion.span>
                                            </div>

                                            <motion.div
                                                initial={false}
                                                animate={{ height: activeService2 === index ? "auto" : 0, opacity: activeService2 === index ? 1 : 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                                                    <p className="text-text-2 text-lg max-w-xl">{item.desc}</p>
                                                    <Button variant="outline" className="border-white/20 hover:bg-white/10 text-white">DETALHES</Button>
                                                </div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionWrapper>

                    <SectionWrapper title="Option 3: Modern Glass Cards (Premium)">
                        <div className="bg-gradient-to-br from-gray-900 to-black p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
                            {/* Background Blur */}
                            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                            <div className="grid md:grid-cols-1 gap-4 relative z-10">
                                {SERVICES_DATA.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        onClick={() => setActiveService3(index)}
                                        className={`rounded-2xl border transition-all duration-500 overflow-hidden cursor-pointer ${activeService3 === index ? 'bg-white/10 border-white/20 backdrop-blur-md shadow-2xl' : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'}`}
                                    >
                                        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-mono text-lg transition-colors ${activeService3 === index ? 'bg-primary text-black' : 'bg-white/5 text-white/40'}`}>
                                                {item.id}
                                            </div>

                                            <div className="flex-1">
                                                <h3 className={`text-xl md:text-2xl font-heading font-semibold mb-1 ${activeService3 === index ? 'text-white' : 'text-white/60'}`}>
                                                    {item.title}
                                                </h3>
                                                <p className="text-sm text-white/40">{item.subtitle}</p>

                                                {activeService3 === index && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.1 }}
                                                        className="pt-4 mt-4 border-t border-white/10"
                                                    >
                                                        <p className="text-text-2 mb-4">{item.desc}</p>
                                                        <div className="flex gap-2 flex-wrap">
                                                            {item.tags.map(tag => (
                                                                <span key={tag} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">{tag}</span>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </div>

                                            <div className={`hidden md:block transition-transform duration-500 ${activeService3 === index ? 'rotate-90 text-primary' : 'text-white/20'}`}>
                                                →
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </SectionWrapper>
                </section>
            </div>
        </main>
    );
}
