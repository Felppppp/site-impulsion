"use client";

import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface StatProps {
    percentage: string;
    description: string;
    detail: string;
}

interface BenefitsSectionProps {
    title: string;
    stats: StatProps[];
    ctaText: string;
    scrollToId?: string;
}

export function Benefits({ title, stats, ctaText, scrollToId }: BenefitsSectionProps) {
    const track = useTrackEvent();

    const handleCtaClick = () => {
        track({
            event: TRACKING_EVENTS.CTA_CLICK,
            category: "benefits",
            label: ctaText,
        });
        if (scrollToId) {
            document.getElementById(scrollToId)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative py-24 bg-bg-1 overflow-hidden" id="benefits">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-heading font-medium tracking-tight text-text-1 mb-8"
                    >
                        {title}
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 auto-rows-fr">
                    {stats.map((stat, idx) => {
                        const isLarge = idx === 0 || idx === 3;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className={cn(
                                    "flex flex-col",
                                    isLarge ? "md:col-span-2" : "md:col-span-1"
                                )}
                            >
                                <Card variant={idx === 1 ? "premium" : "glass"} className="h-full flex flex-col justify-between p-8 hover:border-primary/40 transition-all duration-300 group">
                                    <div>
                                        <div className="text-6xl md:text-7xl font-bold text-primary mb-6 tracking-tighter group-hover:drop-shadow-[0_0_15px_rgba(45,255,111,0.3)] transition-all">
                                            {stat.percentage}
                                        </div>
                                        <p className="text-xl md:text-2xl font-medium text-text-1 mb-6 leading-tight">
                                            {stat.description}
                                        </p>
                                    </div>
                                    <div className="pt-6 mt-auto border-t border-border-1">
                                        <p className="text-base text-text-2 leading-relaxed font-light">
                                            {stat.detail}
                                        </p>
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="text-center mt-12">
                    <h3 className="text-2xl md:text-3xl font-heading font-medium text-text-1 mb-2">Sim, o Google é a nova vitrine da sua empresa.</h3>
                    <p className="text-lg text-text-2 mb-8">E nós ajudamos você a se destacar nela.</p>

                    <button
                        onClick={handleCtaClick}
                        className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg-0 bg-transparent border border-[var(--border-brand)] text-primary hover:bg-[var(--border-1)]"
                    >
                        {ctaText}
                    </button>
                </div>

            </div>
        </section>
    );
}
