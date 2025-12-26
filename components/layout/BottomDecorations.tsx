/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

export default function BottomDecorations() {
    return (
        <>
            <div className="fixed bottom-8 left-8 z-50">
                <div
                    className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center bg-white/5 text-white font-mono text-lg backdrop-blur-md hover:bg-white/10 transition-all duration-300"
                    role="img"
                    aria-label="Inactiveart logo"
                    tabIndex={0}
                >
                    IA
                </div>
            </div>

            <div
                className="fixed bottom-8 right-8 pointer-events-none mix-blend-overlay opacity-30"
                aria-hidden="true"
                role="presentation"
            >
                <div className="flex flex-col items-end gap-1">
                    <div className="w-20 h-[1px] bg-white"></div>
                    <div className="w-12 h-[1px] bg-white"></div>
                    <div className="w-4 h-[1px] bg-white"></div>
                </div>
            </div>
        </>
    );
}
