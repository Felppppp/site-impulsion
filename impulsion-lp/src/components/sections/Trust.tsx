"use client";

import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { motion } from "framer-motion";

interface PartnerProps {
    name: string;
    logo: string;
}

interface TrustSectionProps {
    title: string;
    subtitle?: string;
    partners: PartnerProps[];
}

export function TrustCarousel({ title, subtitle, partners }: TrustSectionProps) {
    const track = useTrackEvent();

    return (
        <section className="py-24 bg-bg-2/30 backdrop-blur-sm relative overflow-hidden">
            <div className="container px-4 text-center mb-16">
                <motion.h2
                    className="text-2xl md:text-3xl font-heading text-text-2 mb-4 tracking-wide font-light"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    {title}
                </motion.h2>
                {subtitle && (
                    <motion.p
                        className="text-lg text-text-3 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>

            <div className="relative w-full overflow-hidden">
                <div className="absolute left-0 top-0 w-32 h-full z-10 bg-gradient-to-r from-bg-0 to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 w-32 h-full z-10 bg-gradient-to-l from-bg-0 to-transparent pointer-events-none" />

                <motion.div
                    className="flex items-center gap-16 animate-infinite-scroll w-max"
                    animate={{ x: [0, -1000] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                >
                    {/* Double the array for seamless loop */}
                    {[...partners, ...partners].map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="flex items-center justify-center w-48 h-24 bg-white/5 rounded-xl backdrop-blur-sm border border-white/5 p-4 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                        >
                            <span className="text-xl font-bold text-white/80">{partner.name}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
