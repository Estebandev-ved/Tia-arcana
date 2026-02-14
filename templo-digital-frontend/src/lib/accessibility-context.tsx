'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AccessibilityContextType {
    highContrast: boolean;
    largeText: boolean;
    toggleHighContrast: () => void;
    toggleLargeText: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
    const [highContrast, setHighContrast] = useState(false);
    const [largeText, setLargeText] = useState(false);

    // Apply classes/attributes to body when state changes
    useEffect(() => {
        if (highContrast) {
            document.documentElement.setAttribute('data-contrast', 'high');
        } else {
            document.documentElement.removeAttribute('data-contrast');
        }

        if (largeText) {
            document.documentElement.setAttribute('data-text', 'large');
        } else {
            document.documentElement.removeAttribute('data-text');
        }
    }, [highContrast, largeText]);

    const toggleHighContrast = () => setHighContrast(prev => !prev);
    const toggleLargeText = () => setLargeText(prev => !prev);

    return (
        <AccessibilityContext.Provider
            value={{
                highContrast,
                largeText,
                toggleHighContrast,
                toggleLargeText
            }}
        >
            {children}
        </AccessibilityContext.Provider>
    );
}

export function useAccessibility() {
    const context = useContext(AccessibilityContext);
    if (context === undefined) {
        throw new Error('useAccessibility must be used within an AccessibilityProvider');
    }
    return context;
}
