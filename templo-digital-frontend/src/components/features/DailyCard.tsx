'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface TarotCard {
    id: number;
    name: string;
    meaning: string;
    emoji: string;
    color: string;
}

const MAJOR_ARCANA: TarotCard[] = [
    { id: 0, name: 'El Loco', meaning: 'Nuevos comienzos, espontaneidad, fe.', emoji: '🃏', color: 'from-yellow-400 to-orange-500' },
    { id: 1, name: 'El Mago', meaning: 'Manifestación, poder personal, acción.', emoji: '🧙‍♂️', color: 'from-purple-500 to-indigo-600' },
    { id: 2, name: 'La Sacerdotisa', meaning: 'Intuición, misterio, sabiduría interior.', emoji: '🌙', color: 'from-blue-400 to-cyan-500' },
    { id: 3, name: 'La Emperatriz', meaning: 'Abundancia, creatividad, naturaleza.', emoji: '👑', color: 'from-green-400 to-emerald-600' },
    { id: 4, name: 'El Emperador', meaning: 'Estructura, autoridad, estabilidad.', emoji: '🏰', color: 'from-red-500 to-rose-700' },
    { id: 5, name: 'El Hierofante', meaning: 'Tradición, guía espiritual, creencias.', emoji: '🗝️', color: 'from-amber-500 to-yellow-600' },
    { id: 6, name: 'Los Enamorados', meaning: 'Amor, armonía, elecciones alineadas.', emoji: '❤️', color: 'from-pink-400 to-rose-500' },
    { id: 7, name: 'El Carro', meaning: 'Determinación, éxito, voluntad.', emoji: '🐎', color: 'from-orange-400 to-red-500' },
    { id: 8, name: 'La Fuerza', meaning: 'Coraje, compasión, control suave.', emoji: '🦁', color: 'from-yellow-500 to-amber-600' },
    { id: 9, name: 'El Ermitaño', meaning: 'Introspección, soledad, guía interior.', emoji: '🏮', color: 'from-slate-500 to-gray-700' },
    { id: 10, name: 'La Rueda de la Fortuna', meaning: 'Cambio, ciclos, suerte.', emoji: '🎡', color: 'from-violet-500 to-purple-600' },
    { id: 11, name: 'La Justicia', meaning: 'Verdad, causa y efecto, claridad.', emoji: '⚖️', color: 'from-blue-500 to-indigo-600' },
    { id: 19, name: 'El Sol', meaning: 'Alegría, éxito, vitalidad.', emoji: '☀️', color: 'from-yellow-300 to-amber-500' },
    { id: 18, name: 'La Luna', meaning: 'Ilusión, sueños, subconsciente.', emoji: '🌑', color: 'from-indigo-400 to-blue-800' },
    { id: 17, name: 'La Estrella', meaning: 'Esperanza, inspiración, serenidad.', emoji: '⭐', color: 'from-cyan-400 to-blue-500' },
    { id: 21, name: 'El Mundo', meaning: 'Completitud, integración, viaje.', emoji: '🌍', color: 'from-emerald-400 to-green-600' },
];

export default function DailyCard() {
    const [isFlipped, setIsFlipped] = useState(false);
    const [card, setCard] = useState<TarotCard | null>(null);

    const handleDrawCard = () => {
        if (isFlipped) return; // Prevent multiple clicks

        // Pick a random card
        const randomCard = MAJOR_ARCANA[Math.floor(Math.random() * MAJOR_ARCANA.length)];
        setCard(randomCard);
        setIsFlipped(true);
    };

    return (
        <div className="relative w-full max-w-sm mx-auto perspective-1000 h-[450px]">
            <div
                className={`relative w-full h-full transition-transform duration-700 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
                onClick={handleDrawCard}
            >
                {/* Front (Card Back Design) */}
                <div className="absolute inset-0 w-full h-full backface-hidden">
                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary to-secondary border-2 border-accent-gold shadow-2xl flex flex-col items-center justify-center p-6 relative overflow-hidden group">
                        {/* Pattern overlay */}
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

                        <div className="relative z-10 text-center">
                            <Sparkles className="w-16 h-16 text-accent-gold animate-pulse mb-4 mx-auto" />
                            <h3 className="font-serif text-2xl text-accent-gold mb-2">Tu Mensaje del Día</h3>
                            <p className="text-text-muted text-sm">Toca para revelar</p>
                        </div>

                        {/* Animated border glow */}
                        <div className="absolute inset-0 rounded-2xl border-4 border-transparent group-hover:border-accent-purple/50 transition-colors duration-500"></div>
                    </div>
                </div>

                {/* Back (Card Face) */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                    <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${card?.color || 'from-gray-800 to-black'} p-1 shadow-2xl`}>
                        <div className="w-full h-full bg-secondary/90 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center justify-center text-center border border-white/20">
                            <div className="text-6xl mb-6 animate-bounce-slow">
                                {card?.emoji}
                            </div>

                            <h3 className="font-serif text-3xl text-white mb-2 font-bold">
                                {card?.name}
                            </h3>

                            <div className="w-16 h-1 bg-accent-gold my-4 rounded-full"></div>

                            <p className="text-lg text-text-light leading-relaxed">
                                {card?.meaning}
                            </p>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsFlipped(false);
                                    setTimeout(() => setCard(null), 300); // Reset after flip back
                                }}
                                className="mt-8 text-sm text-text-muted hover:text-white transition-colors flex items-center gap-2"
                            >
                                ↺ Volver a barajar
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hint text below */}
            {!isFlipped && (
                <div className="absolute -bottom-12 left-0 right-0 text-center animate-pulse">
                    <p className="text-accent-gold text-sm font-medium">✨ Concéntrate en una pregunta y toca la carta ✨</p>
                </div>
            )}
        </div>
    );
}
