/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

import { HeaderProps } from '@/types';

export default function Header({
    systemVersion = "System_v2.0 // Access_Hub",
    userId = "USER_01"
}: HeaderProps) {
    return (
        <header
            role="banner"
            aria-label="System header"
            className="flex justify-between items-end px-1 pb-2 border-b border-white/5"
        >
            <div className="flex items-center gap-3">
                <span
                    className="w-1.5 h-1.5 rounded-full bg-white/30"
                    aria-hidden="true"
                ></span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                    {systemVersion}
                </span>
            </div>
            <div
                className="font-mono text-[10px] text-white/30 tracking-widest"
                aria-label={`User ID: ${userId}`}
            >
                ID: {userId}
            </div>
        </header>
    );
}
