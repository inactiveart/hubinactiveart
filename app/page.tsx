/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

"use client";

import { motion } from "framer-motion";
import { Github, Fingerprint, Mail, Globe } from "lucide-react";
import { containerVariants } from "@/components/animations/variants";
import Header from "@/components/layout/Header";
import BackgroundEffects from "@/components/layout/BackgroundEffects";
import BottomDecorations from "@/components/layout/BottomDecorations";
import HeroCard from "@/components/cards/HeroCard";
import ProjectCard from "@/components/cards/ProjectCard";
import LinkCard from "@/components/cards/LinkCard";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-[16px] lg:p-[48px] relative overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <BackgroundEffects />

      <main
        id="main-content"
        role="main"
        aria-label="Personal command center"
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-6"
      >
        <Header systemVersion="System_v2.0 // Access_Hub" userId="USER_01" />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          role="region"
          aria-label="Navigation cards"
        >
          <HeroCard
            title="INACTIVE"
            highlightText="ART"
            subtitle={["UI Engineer &", "System Architect"]}
            statusText="System Online"
          />

          <ProjectCard
            title="TOURISM CRM V1.1"
            subtitle="Dashboard Interface // Proprietary"
            href="#"
            backgroundImage="/images/tourism-crm-transparent.png"
          />

          <LinkCard
            title="GitHub"
            subtitle="// Code & Repos"
            href="https://github.com/inactiveart"
            icon={Github}
            target="_blank"
            rel="noopener noreferrer"
          />

          <LinkCard
            title="Identity"
            subtitle="// Profile & Specs"
            href="https://inactiveart.com/identity"
            icon={Fingerprint}
            target="_blank"
            rel="noopener noreferrer"
          />

          <LinkCard
            title="Contact"
            subtitle="// Encrypted Mail"
            href="https://inactiveart.com/contact"
            icon={Mail}
            target="_blank"
            rel="noopener noreferrer"
          />

          <LinkCard
            title="InactiveArt.com"
            subtitle="// Main_Site"
            href="https://inactiveart.com"
            icon={Globe}
          />
        </motion.div>
      </main>

      <BottomDecorations />
    </div>
  );
}
