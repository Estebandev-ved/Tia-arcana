'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useTutorial } from '@/lib/tutorial-context';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isAuthenticated, logout, user } = useAuth();
    const { startTour } = useTutorial();
    const pathname = usePathname();
    const isAdmin = user?.role === 'ADMIN';

    const handleHelpClick = () => {
        if (pathname === '/servicios') {
            startTour('servicios');
        } else if (pathname.startsWith('/reservar')) {
            startTour('reservar');
        } else {
            // Default or alert
            alert('Ve a Servicios o Reservar para iniciar el tutorial.');
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/90 backdrop-blur-md border-b border-mystic/30 shadow-lg shadow-mystic/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-110">
                            <Image
                                src="/logosinfondo.png"
                                alt="La Tía Arcana"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        <span className="font-serif text-xl font-semibold bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent hidden sm:block">
                            La Tía Arcana
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={handleHelpClick}
                            className="bg-accent-gold/10 text-accent-gold border border-accent-gold/30 px-3 py-1 rounded-full text-sm hover:bg-accent-gold/20 transition-all flex items-center gap-1"
                        >
                            <span className="text-lg">❓</span> Ayuda
                        </button>
                        <Link
                            href="/servicios"
                            className="text-text-light hover:text-accent-purple transition-colors"
                        >
                            Servicios
                        </Link>
                        <Link
                            href="/testimonios"
                            className="text-text-light hover:text-accent-purple transition-colors"
                        >
                            Testimonios
                        </Link>
                        <Link
                            href="/sobre-mi"
                            className="text-text-light hover:text-accent-purple transition-colors"
                        >
                            Sobre Mí
                        </Link>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                {isAdmin && (
                                    <Link
                                        href="/admin"
                                        className="flex items-center gap-2 text-text-light hover:text-accent-gold transition-colors bg-gradient-to-r from-violet-500/10 to-amber-500/10 px-3 py-2 rounded-lg border border-violet-500/30 hover:border-amber-500/50"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                        <span className="font-medium">Admin</span>
                                    </Link>
                                )}
                                <Link
                                    href="/mi-cuenta"
                                    className="text-text-light hover:text-accent-purple transition-colors"
                                >
                                    Mi Cuenta
                                </Link>
                                <button
                                    onClick={logout}
                                    className="btn-silver text-sm py-2 px-4"
                                >
                                    Salir
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="btn-mystic text-sm py-2 px-4">
                                Iniciar Sesión
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-4 md:hidden">
                        <button
                            onClick={handleHelpClick}
                            className="text-accent-gold p-2"
                        >
                            ❓
                        </button>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-text-light"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-border-subtle">
                        <div className="flex flex-col gap-4">
                            <button
                                onClick={() => {
                                    handleHelpClick();
                                    setIsMenuOpen(false);
                                }}
                                className="text-left text-accent-gold hover:text-accent-gold/80 transition-colors flex items-center gap-2"
                            >
                                <span>❓</span> Tutorial de Ayuda
                            </button>
                            <Link
                                href="/servicios"
                                className="text-text-light hover:text-accent-gold transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Servicios
                            </Link>
                            <Link
                                href="/testimonios"
                                className="text-text-light hover:text-accent-gold transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Testimonios
                            </Link>
                            <Link
                                href="/sobre-mi"
                                className="text-text-light hover:text-accent-gold transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Sobre Mí
                            </Link>
                            {isAuthenticated ? (
                                <>
                                    {isAdmin && (
                                        <Link
                                            href="/admin"
                                            className="flex items-center gap-2 text-text-light hover:text-accent-gold transition-colors bg-gradient-to-r from-violet-500/10 to-amber-500/10 px-3 py-2 rounded-lg border border-violet-500/30"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                            <span className="font-medium">Panel de Admin</span>
                                        </Link>
                                    )}
                                    <Link
                                        href="/mi-cuenta"
                                        className="text-text-light hover:text-accent-gold transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Mi Cuenta
                                    </Link>
                                    <button onClick={logout} className="btn-silver w-full">
                                        Salir
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    className="btn-gold text-center"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Iniciar Sesión
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
