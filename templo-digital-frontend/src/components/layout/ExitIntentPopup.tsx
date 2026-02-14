'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Sparkles } from 'lucide-react';

export default function ExitIntentPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [hasBeenShown, setHasBeenShown] = useState(false);

    useEffect(() => {
        // Check if already shown in this session
        const shownInSession = sessionStorage.getItem('exitPopupShown');
        if (shownInSession) {
            setHasBeenShown(true);
            return;
        }

        const handleMouseLeave = (e: MouseEvent) => {
            if (e.clientY <= 0 && !hasBeenShown) {
                showPopup();
            }
        };

        // For mobile: show after 30 seconds if not shown
        const mobileTimer = setTimeout(() => {
            if (!hasBeenShown && window.innerWidth < 768) {
                showPopup();
            }
        }, 30000);

        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            document.removeEventListener('mouseleave', handleMouseLeave);
            clearTimeout(mobileTimer);
        };
    }, [hasBeenShown]);

    const showPopup = () => {
        setIsVisible(true);
        setHasBeenShown(true);
        sessionStorage.setItem('exitPopupShown', 'true');
    };

    const closePopup = () => {
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop with blur */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
                onClick={closePopup}
            />

            {/* Popup Content */}
            <div className="relative w-full max-w-lg bg-mystic-gradient border-2 border-accent-gold/30 rounded-2xl shadow-2xl transform transition-all duration-500 scale-100 overflow-hidden">
                {/* Decorative Stars Background */}
                <div className="absolute inset-0 stars-bg opacity-30 pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={closePopup}
                    className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors z-20"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="flex flex-col items-center text-center p-8 relative z-10">
                    {/* Floating Logo */}
                    <div className="relative w-32 h-32 mb-6 animate-float">
                        <div className="absolute inset-0 bg-accent-gold/20 blur-xl rounded-full" />
                        <Image
                            src="/logosinfondo.png"
                            alt="Tía Arcana Logo"
                            fill
                            className="object-contain"
                        />
                    </div>

                    {/* Content */}
                    <h3 className="font-serif text-3xl text-accent-gold mb-2 flex items-center gap-2">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                        ¡Espera, alma viajera!
                    </h3>

                    <p className="text-purple-100 mb-6 text-lg">
                        El universo no cree en las coincidencias. Antes de irte, quiero regalarte un <span className="text-accent-gold font-bold">10% de descuento</span> en tu primera lectura de Tarot.
                    </p>

                    {/* Action Button */}
                    <a
                        href="https://wa.me/573000000000?text=Hola%20T%C3%ADa%20Arcana,%20quiero%20reclamar%20mi%2010%25%20de%20descuento%20m%C3%A1gico%20%E2%9C%A8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold w-full py-4 text-lg font-bold shadow-[0_0_20px_rgba(251,191,36,0.4)] hover:shadow-[0_0_30px_rgba(251,191,36,0.6)] transform hover:scale-[1.02] transition-all"
                        onClick={closePopup}
                    >
                        🎁 Reclamar Mi Regalo Místico
                    </a>

                    <button
                        onClick={closePopup}
                        className="mt-4 text-sm text-purple-300 hover:text-white transition-colors border-b border-transparent hover:border-purple-300"
                    >
                        No gracias, prefiero seguir mi camino sin descuento
                    </button>
                </div>
            </div>
        </div>
    );
}
