/**
 * @architect    Inactiveart (System Architect & UI Engineer)
 * @project      Inactiveart Access Hub (V1.0)
 * @copyright    2025 Inactiveart. All rights reserved.
 * @description  Secure interface component for the main hub system.
 */

export default function BackgroundEffects() {
    return (
        <div
            className="fixed inset-0 pointer-events-none"
            aria-hidden="true"
            role="presentation"
        >
            <div className="absolute inset-0 bg-noise z-0"></div>
            <div className="absolute top-[-10%] left-[20%] w-[800px] h-[800px] bg-purple-900/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[20%] w-[600px] h-[600px] bg-emerald-900/5 rounded-full blur-[100px]"></div>
        </div>
    );
}
