"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Each route change mounts a new wrapper to animate its content independently.
function FadeInOnMount({ children }: { children: React.ReactNode }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const raf = window.requestAnimationFrame(() => setVisible(true));
        return () => window.cancelAnimationFrame(raf);
    }, []);

    return (
        <div className={`transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}>
            {children}
        </div>
    );
}

export default function PageTransitions({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        // Keyed by pathname so a new FadeInOnMount instance mounts for each route
        <div key={pathname}>
            <FadeInOnMount>{children}</FadeInOnMount>
        </div>
    );
}
