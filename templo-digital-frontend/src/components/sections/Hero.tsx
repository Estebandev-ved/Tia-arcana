import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background with stars effect */}
            <div className="absolute inset-0 bg-mystic-gradient">
                <div className="absolute inset-0 stars-bg opacity-60" />
                <div className="particles" />
                {/* Animated glow orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-fuchsia/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-2/3 left-1/3 w-64 h-64 bg-mystic/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <div className="fade-in">
                    {/* Logo flotante */}
                    <div className="mb-8 relative inline-block">
                        <div className="relative w-36 h-36 mx-auto float">
                            <Image
                                src="/logosinfondo.png"
                                alt="La Tía Arcana"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    {/* Main heading */}
                    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-text-light mb-6 leading-tight">
                        Descubre el Camino hacia tu{' '}
                        <span className="shimmer-gold">Armonía Interior</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-8 slide-in-left" style={{ animationDelay: '0.3s' }}>
                        Sesiones personalizadas de orientación espiritual para iluminar tu vida,
                        sanar relaciones y encontrar claridad en momentos de incertidumbre.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center slide-in-right" style={{ animationDelay: '0.5s' }}>
                        <Link href="/servicios" className="btn-mystic text-lg px-8 py-4">
                            ✨ Explorar Servicios
                        </Link>
                        <Link href="/reservar" className="btn-outline-gold text-lg px-8 py-4">
                            🔮 Agendar Sesión
                        </Link>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-12 flex flex-wrap justify-center gap-8 text-text-muted text-sm scale-in" style={{ animationDelay: '0.7s' }}>
                        <div className="flex items-center gap-2 hover:text-accent-purple transition-colors">
                            <span className="text-accent-gold">★★★★★</span>
                            <span>+500 clientes satisfechos</span>
                        </div>
                        <div className="flex items-center gap-2 hover:text-accent-purple transition-colors">
                            <span className="text-accent-fuchsia">🔮</span>
                            <span>10+ años de experiencia</span>
                        </div>
                        <div className="flex items-center gap-2 hover:text-accent-purple transition-colors">
                            <span className="text-accent-purple">🌙</span>
                            <span>Sesiones virtuales</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}

