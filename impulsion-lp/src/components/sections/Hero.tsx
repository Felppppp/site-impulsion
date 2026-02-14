"use client";

import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { Button } from "@/components/ui/Button";
import { type ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import { ArrowDown } from "lucide-react";

interface HeroProps {
    headline: string;
    subheadline: string;
    ctaText: string;
    scrollToId?: string;
}

export function Hero({ headline, subheadline, ctaText, scrollToId }: HeroProps) {
    const track = useTrackEvent();

    const handleCtaClick = () => {
        track({
            event: TRACKING_EVENTS.CTA_CLICK,
            category: "hero",
            label: ctaText,
        });
        if (scrollToId) {
            document.getElementById(scrollToId)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-32 bg-white">
            {/* Subtle Green Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#2DFF6F]/10 z-0 pointer-events-none" />




            <div className="container relative z-10 flex flex-col items-center text-center px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-8"
                >
                    <Image
                        src="/logo_white_bg.webp"
                        alt="Impulsion Logo"
                        width={200}
                        height={60}
                        className="h-12 w-auto md:h-16"
                        priority
                    />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-heading font-medium tracking-tight text-black mb-6 max-w-4xl"
                >
                    {headline}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-2xl mb-10 leading-relaxed"
                >
                    {subheadline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                >
                    <Button
                        variant="primary"
                        onClick={handleCtaClick}
                        className="text-lg px-10 py-6 text-black font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40"
                    >
                        {ctaText}
                    </Button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="mt-8 text-sm text-gray-500"
                >
                    * Consultorias gratuitas limitadas por cidade
                </motion.div>
            </div>
            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                    opacity: { delay: 1, duration: 1 },
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
                onClick={() => document.getElementById(scrollToId || '')?.scrollIntoView({ behavior: 'smooth' })}
            >
                <div className="flex items-center justify-center w-12 h-12 bg-black rounded-full shadow-lg shadow-black/10 hover:shadow-black/20 transition-all hover:scale-105">
                    <ArrowDown className="text-white w-5 h-5" />
                </div>
            </motion.div>

            {/* Infinity Line Marquee */}
            <div className="absolute bottom-8 left-0 w-full overflow-hidden flex z-20 opacity-40 mix-blend-multiply pointer-events-none">
                <div className="animate-marquee whitespace-nowrap flex items-center">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="mx-4 text-base md:text-xl font-medium text-black uppercase tracking-[0.2em] flex items-center">
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                        </div>
                    ))}
                </div>
                <div className="animate-marquee whitespace-nowrap flex items-center">
                    {[...Array(10)].map((_, i) => (
                        <div key={`duplicate-${i}`} className="mx-4 text-base md:text-xl font-medium text-black uppercase tracking-[0.2em] flex items-center">
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                            <span className="mx-3 text-[#2DFF6F] text-lg">/</span> IMPULSI.ON
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
