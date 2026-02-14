"use client";

import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { motion } from "framer-motion";

interface ServiceProps {
    title: string;
    description: string;
}

interface ServicesSectionProps {
    title: string;
    subtitle?: string;
    services: ServiceProps[];
}

export function Services({ title, subtitle, services }: ServicesSectionProps) {
    const track = useTrackEvent();

    return (
        <section className="py-24 bg-gradient-to-b from-bg-0 to-bg-1 overflow-hidden" id="services">
            <div className="container px-4 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-heading font-medium tracking-tight text-text-1 mb-6"
                >
                    {title}
                </motion.h2>
                {subtitle && (
                    <motion.p
                        className="text-xl text-text-2 mb-16 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        {subtitle}
                    </motion.p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="p-8 border border-border-1 rounded-2xl bg-bg-2/30 backdrop-blur-sm shadow-soft hover:shadow-glow-soft transition-all duration-300"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-xl font-bold font-heading text-text-1 mb-4">{service.title}</h3>
                            <p className="text-text-2">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

