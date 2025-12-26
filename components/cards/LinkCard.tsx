/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

"use client";

import { motion } from "framer-motion";
import { itemVariants } from "@/components/animations/variants";
import { LinkCardProps } from "@/types";

export default function LinkCard({
    title,
    subtitle,
    href,
    icon: Icon,
    target = "_blank",
    rel = "noopener noreferrer",
    className = ""
}: LinkCardProps) {
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.open(href, target);
        }
    };

    return (
        <motion.a
            href={href}
            target={target}
            rel={rel}
            className={`glass-panel col-span-1 md:col-span-6 lg:col-span-3 rounded-[24px] p-[24px] flex flex-col justify-center items-center gap-4 group h-[200px] relative overflow-hidden ${className}`}
            variants={itemVariants}
            aria-label={`${title} - ${subtitle.replace('//', '').trim()}`}
            tabIndex={0}
            onKeyDown={handleKeyDown}
        >
            <div
                className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300 z-10"
                aria-hidden="true"
            >
                <Icon className="w-7 h-7 text-gray-300" />
            </div>
            <div className="text-center z-10">
                <h4 className="font-bold text-sm tracking-widest uppercase text-white">
                    {title}
                </h4>
                <p className="font-mono text-[10px] text-gray-500 mt-1 uppercase group-hover:text-white/60 transition-colors duration-300">
                    {subtitle}
                </p>
            </div>
            <div
                className="absolute -right-4 -bottom-4 opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-500"
                aria-hidden="true"
            >
                <Icon className="w-24 h-24 text-white" />
            </div>
        </motion.a>
    );
}
