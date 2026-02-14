import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: string;
    trackingLabel?: string;
    onTrackFocus?: (label: string) => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, error, trackingLabel, onFocus, onTrackFocus, ...props }, ref) => {
        return (
            <div className="relative w-full">
                <input
                    className={cn(
                        "w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.10)] rounded-2xl px-4 py-3 md:px-5 md:py-4 text-bg-0 text-base placeholder:text-text-3 transition-all",
                        "focus:outline-none focus:border-[var(--border-brand)] focus:ring-[6px] focus:ring-[rgba(45,255,111,0.10)]",
                        error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
                        className
                    )}
                    onFocus={(e) => {
                        onFocus?.(e);
                        if (trackingLabel) onTrackFocus?.(trackingLabel);
                    }}
                    ref={ref}
                    {...props}
                />
                {error && (
                    <span className="text-xs text-red-400 mt-1 ml-1">{error}</span>
                )}
            </div>
        );
    }
);
Input.displayName = "Input";

export { Input };
