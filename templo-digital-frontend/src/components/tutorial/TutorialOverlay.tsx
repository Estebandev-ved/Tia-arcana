'use client';

import { useTutorial } from '@/lib/tutorial-context';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function TutorialOverlay() {
    const { isActive, currentTour, currentStepIndex, nextStep, prevStep, endTour } = useTutorial();
    const [mounted, setMounted] = useState(false);
    const [tooltipStyles, setTooltipStyles] = useState({});

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (isActive && currentTour[currentStepIndex]) {
            const step = currentTour[currentStepIndex];
            const element = document.querySelector(step.target);

            if (element) {
                const rect = element.getBoundingClientRect();
                const viewportHeight = window.innerHeight;
                const viewportWidth = window.innerWidth;

                // Basic positioning logic
                let top = rect.bottom + 10;
                let left = rect.left + (rect.width / 2) - 150; // Center horizontally

                // Adjust if off-screen
                if (left < 10) left = 10;
                if (left + 300 > viewportWidth) left = viewportWidth - 310;

                if (step.position === 'top') {
                    top = rect.top - 150; // Approximate height of tooltip
                }

                // If specific position requested but element not found or fallback needed, handle here
                // For now simple bottom positioning with edge detection

                setTooltipStyles({
                    top: `${top + window.scrollY}px`,
                    left: `${left + window.scrollX}px`,
                    position: 'absolute',
                    zIndex: 9999,
                    width: '300px'
                });

                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                // Fallback if element not found (e.g. dynamic content not loaded)
                setTooltipStyles({
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    position: 'fixed',
                    zIndex: 9999,
                    width: '300px'
                });
            }
        }
    }, [isActive, currentStepIndex, currentTour]);

    if (!mounted || !isActive) return null;

    const currentStep = currentTour[currentStepIndex];
    if (!currentStep) return null;

    return createPortal(
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/60 z-[9998] transition-opacity duration-300" onClick={endTour} />

            {/* Tooltip */}
            <div
                className="bg-secondary border border-accent-gold rounded-xl p-6 shadow-2xl shadow-accent-purple/50 animate-bounce-subtle"
                style={tooltipStyles as any}
            >
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-lg text-accent-gold font-bold">
                        {currentStep.title}
                    </h3>
                    <button onClick={endTour} className="text-text-muted hover:text-red-400">
                        ✕
                    </button>
                </div>

                <p className="text-text-light mb-6 text-sm leading-relaxed">
                    {currentStep.content}
                </p>

                <div className="flex justify-between items-center">
                    <div className="flex gap-1 text-xs text-text-muted">
                        {currentTour.map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-2 w-2 rounded-full ${idx === currentStepIndex ? 'bg-accent-purple' : 'bg-mystic/30'}`}
                            />
                        ))}
                    </div>

                    <div className="flex gap-2">
                        {currentStepIndex > 0 && (
                            <button
                                onClick={prevStep}
                                className="px-3 py-1 text-sm text-text-muted hover:text-text-light"
                            >
                                Anterior
                            </button>
                        )}
                        <button
                            onClick={nextStep}
                            className="btn-mystic text-xs py-1 px-3"
                        >
                            {currentStepIndex === currentTour.length - 1 ? 'Finalizar' : 'Siguiente'}
                        </button>
                    </div>
                </div>
            </div>
        </>,
        document.body
    );
}
