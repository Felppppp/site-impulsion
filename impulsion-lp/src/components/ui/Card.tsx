"use client";

import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";
import { type HTMLAttributes, forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
    variant?: "glass" | "premium" | "solid" | "outline";
    trackingLabel?: string;
    asChild?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = "glass", trackingLabel, children, ...props }, ref) => {
        const track = useTrackEvent();

        const variants = {
            glass:
                "bg-[rgba(14,59,38,0.62)] border border-[rgba(255,255,255,0.08)] backdrop-blur-[16px] rounded-2xl shadow-soft",
            premium:
                "bg-gradient-to-b from-[rgba(45,255,111,0.18)] to-[rgba(0,0,0,0.35)] border border-[rgba(45,255,111,0.18)] shadow-glow-soft rounded-2xl",
            solid:
                "bg-bg-2 border border-border-1 rounded-2xl shadow-sm",
            outline:
                "bg-transparent border border-border-1 rounded-2xl",
        };

        return (
            <motion.div
                ref={ref}
                className={cn(
                    "p-6 md:p-8",
                    variants[variant],
                    className
                )}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);
Card.displayName = "Card";

export { Card };
