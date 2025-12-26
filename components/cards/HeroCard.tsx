/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

"use client";

import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import { itemVariants } from "@/components/animations/variants";
import { HeroCardProps } from "@/types";

export default function HeroCard({
    title,
    highlightText,
    subtitle,
    statusText = "System Online",
    className = ""
}: HeroCardProps) {
    return (
        <motion.div
            className={`glass-panel col-span-1 md:col-span-12 lg:col-span-4 rounded-[24px] p-[32px] flex flex-col justify-between h-[340px] relative group overflow-hidden ${className}`}
            variants={itemVariants}
            role="article"
            aria-label="Personal branding card"
            tabIndex={0}
        >
            <div className="flex justify-between items-start z-10">
                <div
                    className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center bg-white/5 text-white font-mono text-lg"
                    role="img"
                    aria-label="Inactiveart initials"
                >
                    IA
                </div>
                <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/30 border border-emerald-500/10"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="font-mono text-[9px] font-bold tracking-wider text-emerald-500/80 uppercase">
                        {statusText}
                    </span>
                </div>
            </div>

            <div className="z-10 mt-auto">
                <h1 className="text-4xl font-bold tracking-tight mb-3 text-white">
                    {title}<span className="prism-text">{highlightText}</span>
                </h1>
                <div className="flex items-center gap-3">
                    <div className="h-[1px] w-4 bg-white/20" aria-hidden="true"></div>
                    <p className="font-mono text-xs text-gray-400 tracking-wider uppercase">
                        {subtitle.map((line, i) => (
                            <span key={i}>
                                {line}
                                {i < subtitle.length - 1 && <br />}
                            </span>
                        ))}
                    </p>
                </div>
            </div>

            <div
                className="absolute -bottom-4 -right-4 opacity-[0.02] transform rotate-12 pointer-events-none group-hover:scale-105 transition-transform duration-700"
                aria-hidden="true"
            >
                <LayoutGrid className="w-[180px] h-[180px]" />
            </div>
        </motion.div>
    );
}
