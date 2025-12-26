/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

import { LucideIcon } from 'lucide-react';

export interface CardBaseProps {
    className?: string;
}

export interface HeroCardProps extends CardBaseProps {
    title: string;
    highlightText: string;
    subtitle: string[];
    statusText?: string;
}

export interface ProjectCardProps extends CardBaseProps {
    title: string;
    subtitle: string;
    href: string;
    backgroundImage: string;
}

export interface LinkCardProps extends CardBaseProps {
    title: string;
    subtitle: string;
    href: string;
    icon: LucideIcon;
    target?: '_blank' | '_self';
    rel?: string;
}

export interface HeaderProps {
    systemVersion?: string;
    userId?: string;
}
