'use client';

import { useAccessibility } from '@/lib/accessibility-context';
import { useState } from 'react';

export default function AccessibilityMenu() {
    const { highContrast, largeText, toggleHighContrast, toggleLargeText } = useAccessibility();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-4 left-4 z-50">
            {isOpen && (
                <div className="mb-4 bg-secondary border border-accent-silver rounded-lg p-4 shadow-xl w-64 animate-slide-in-left">
                    <h3 className="font-serif text-accent-silver mb-3 text-sm font-semibold uppercase tracking-wider">
                        Accesibilidad
                    </h3>

                    <div className="space-y-3">
                        {/* High Contrast Toggle */}
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-text-light">Alto Contraste</span>
                            <button
                                onClick={toggleHighContrast}
                                className={`w-12 h-6 rounded-full transition-colors relative ${highContrast ? 'bg-accent-gold' : 'bg-gray-600'
                                    }`}
                                aria-label="Alternar alto contraste"
                            >
                                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${highContrast ? 'translate-x-6' : 'translate-x-0'
                                    }`} />
                            </button>
                        </div>

                        {/* Large Text Toggle */}
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-text-light">Texto Grande</span>
                            <button
                                onClick={toggleLargeText}
                                className={`w-12 h-6 rounded-full transition-colors relative ${largeText ? 'bg-accent-gold' : 'bg-gray-600'
                                    }`}
                                aria-label="Alternar texto grande"
                            >
                                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${largeText ? 'translate-x-6' : 'translate-x-0'
                                    }`} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-secondary text-accent-silver hover:text-white border border-accent-silver hover:border-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
                aria-label="Menú de Accesibilidad"
                title="Opciones de Accesibilidad"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    {/* Simple stick figure icon or similar */}
                    <circle cx="12" cy="7" r="4" />
                    <path d="M12 11v10m-4-7h8" />
                </svg>
            </button>
        </div>
    );
}
