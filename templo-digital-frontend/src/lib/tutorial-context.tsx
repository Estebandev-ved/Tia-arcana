'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { tourSteps, TourStep } from './tour-steps';

interface TutorialContextType {
    isActive: boolean;
    currentStepIndex: number;
    currentTour: TourStep[];
    startTour: (tourId: string) => void;
    endTour: () => void;
    nextStep: () => void;
    prevStep: () => void;
}

const TutorialContext = createContext<TutorialContextType | undefined>(undefined);

export function TutorialProvider({ children }: { children: React.ReactNode }) {
    const [isActive, setIsActive] = useState(false);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [currentTourId, setCurrentTourId] = useState<string | null>(null);
    const pathname = usePathname();

    // Reset tour if route changes to a page not relevant to the current tour
    useEffect(() => {
        if (isActive && currentTourId) {
            // Simple check: if we leave the expected route base, end tour.
            // For now, we'll just let the user close it manually or handle it in the steps logic if needed.
            // This is a basic implementation.
        }
    }, [pathname, isActive, currentTourId]);

    const startTour = (tourId: string) => {
        if (tourSteps[tourId]) {
            setCurrentTourId(tourId);
            setCurrentStepIndex(0);
            setIsActive(true);
        }
    };

    const endTour = () => {
        setIsActive(false);
        setCurrentStepIndex(0);
        setCurrentTourId(null);
    };

    const nextStep = () => {
        if (currentTourId && tourSteps[currentTourId]) {
            if (currentStepIndex < tourSteps[currentTourId].length - 1) {
                setCurrentStepIndex(prev => prev + 1);
            } else {
                endTour(); // End if last step
            }
        }
    };

    const prevStep = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(prev => prev - 1);
        }
    };

    const currentTour = currentTourId ? tourSteps[currentTourId] : [];

    return (
        <TutorialContext.Provider
            value={{
                isActive,
                currentStepIndex,
                currentTour,
                startTour,
                endTour,
                nextStep,
                prevStep
            }}
        >
            {children}
        </TutorialContext.Provider>
    );
}

export function useTutorial() {
    const context = useContext(TutorialContext);
    if (context === undefined) {
        throw new Error('useTutorial must be used within a TutorialProvider');
    }
    return context;
}
