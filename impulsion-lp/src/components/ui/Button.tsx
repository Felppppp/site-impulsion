"use client";

import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "ghost" | "outline";
    size?: "sm" | "default" | "lg" | "icon";
    trackingLabel?: string;
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "default", trackingLabel, onClick, children, ...props }, ref) => {
        const track = useTrackEvent();

        const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            if (trackingLabel) {
                track({
                    event: TRACKING_EVENTS.CTA_CLICK,
                    category: "interaction",
                    label: trackingLabel,
                    metadata: { variant, size },
                });
            }
            onClick?.(e);
        };

        const variants = {
            primary:
                "bg-primary text-bg-0 shadow-glow-primary hover:bg-primary-hover",
            secondary:
                "bg-transparent border border-[var(--border-brand)] text-primary hover:bg-[var(--border-1)]",
            outline:
                "bg-transparent border border-[var(--border-brand)] text-primary hover:bg-[var(--border-1)]",
            ghost:
                "bg-transparent text-text-2 hover:text-text-1 hover:bg-[var(--border-1)]",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            default: "px-8 py-3 text-base",
            lg: "px-10 py-4 text-lg",
            icon: "h-10 w-10 p-2",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg-0 disabled:opacity-50 disabled:pointer-events-none",
                    variants[variant],
                    sizes[size],
                    className
                )}
                onClick={handleClick}
                {...props}
            >
                {children}
            </motion.button>
        );

    }
);
Button.displayName = "Button";

export { Button };
