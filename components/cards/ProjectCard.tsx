/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { itemVariants } from "@/components/animations/variants";
import { ProjectCardProps } from "@/types";

export default function ProjectCard({
    title,
    subtitle,
    href,
    backgroundImage,
    className = ""
}: ProjectCardProps) {
    return (
        <motion.a
            href={href}
            className={`glass-panel col-span-1 md:col-span-12 lg:col-span-8 rounded-[24px] p-[24px] relative overflow-hidden group h-[340px] block ${className}`}
            variants={itemVariants}
            aria-label={`${title} - ${subtitle}`}
            tabIndex={0}
        >
            <div className="relative w-full h-full rounded-[16px] overflow-hidden">
                <Image
                    src={backgroundImage}
                    alt={`${title} dashboard preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                    className="object-cover object-top"
                    priority
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" aria-hidden="true"></div>

                <div className="absolute top-6 left-6 right-6 z-10 flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-lg">
                            {title}
                        </h3>
                        <span className="font-mono text-[10px] text-gray-200 uppercase tracking-widest mt-1 block drop-shadow-md">
                            {subtitle}
                        </span>
                    </div>
                    <div
                        className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300"
                        aria-hidden="true"
                    >
                        <ArrowUpRight className="text-white/80 w-4 h-4" />
                    </div>
                </div>
            </div>
        </motion.a>
    );
}
