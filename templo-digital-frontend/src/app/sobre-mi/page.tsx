'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function SobreMiPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative py-20 px-4 bg-mystic-gradient overflow-hidden">
                <div className="absolute inset-0 stars-bg opacity-40" />
                <div className="particles" />

                <div className="relative z-10 max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Image */}
                        <div className="relative fade-in">
                            <div className="relative w-80 h-80 mx-auto lg:w-96 lg:h-96">
                                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/30 to-accent-fuchsia/30 rounded-full blur-3xl" />
                                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-accent-gold glow-gold">
                                    <Image
                                        src="/logosinfondo.png"
                                        alt="La Tía Arcana"
                                        fill
                                        className="object-contain p-8"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Text */}
                        <div className="slide-in-right">
                            <span className="text-accent-fuchsia text-sm uppercase tracking-wider">Conoce a tu guía</span>
                            <h1 className="font-serif text-4xl md:text-5xl text-accent-gold mt-2 mb-6">
                                La Tía Arcana
                            </h1>
                            <p className="text-text-light text-lg mb-6 leading-relaxed">
                                Soy Arcana, guía espiritual y consejera energética con más de 10 años de experiencia
                                ayudando a personas a encontrar claridad, armonía y propósito en sus vidas.
                            </p>
                            <p className="text-text-muted mb-8">
                                Mi misión es acompañarte en tu camino de autodescubrimiento, utilizando herramientas
                                ancestrales como el tarot, la lectura de energías y rituales de armonización para
                                iluminar tu camino.
                            </p>
                            <Link href="/servicios" className="btn-gold inline-block">
                                Ver Mis Servicios
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mi Historia */}
            <section className="py-20 px-4 bg-secondary">
                <div className="max-w-4xl mx-auto">
                    <h2 className="font-serif text-3xl md:text-4xl text-accent-gold text-center mb-12">
                        Mi Historia
                    </h2>

                    <div className="space-y-8 text-text-light">
                        <p className="text-lg leading-relaxed">
                            Desde muy joven, sentí una conexión especial con las energías que nos rodean.
                            Mi abuela, quien también era una guía espiritual, me inició en el mundo del tarot
                            y las prácticas ancestrales de sanación.
                        </p>

                        <p className="text-lg leading-relaxed">
                            A lo largo de los años, he dedicado mi vida a estudiar diversas tradiciones
                            esotéricas, desde el tarot clásico hasta las prácticas de limpieza energética
                            de diferentes culturas. Esta formación me ha permitido desarrollar un enfoque
                            único que combina lo mejor de cada tradición.
                        </p>

                        <p className="text-lg leading-relaxed">
                            He tenido el privilegio de ayudar a más de 500 personas a transformar sus vidas,
                            encontrar el amor, mejorar sus relaciones y descubrir su verdadero propósito.
                        </p>
                    </div>
                </div>
            </section>

            {/* Valores y Filosofía */}
            <section className="py-20 px-4 bg-primary">
                <div className="max-w-6xl mx-auto">
                    <h2 className="font-serif text-3xl md:text-4xl text-accent-gold text-center mb-12">
                        Mi Filosofía
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Valor 1 */}
                        <div className="card-mystic p-8 text-center">
                            <span className="text-5xl mb-4 block">🌟</span>
                            <h3 className="font-serif text-xl text-accent-gold mb-4">Empatía y Respeto</h3>
                            <p className="text-text-muted">
                                Cada persona es única. Escucho sin juzgar y te acompaño con amor
                                en tu proceso de transformación.
                            </p>
                        </div>

                        {/* Valor 2 */}
                        <div className="card-mystic p-8 text-center">
                            <span className="text-5xl mb-4 block">🔮</span>
                            <h3 className="font-serif text-xl text-accent-gold mb-4">Sabiduría Ancestral</h3>
                            <p className="text-text-muted">
                                Combino el conocimiento milenario con la intuición para
                                brindarte la guía que necesitas.
                            </p>
                        </div>

                        {/* Valor 3 */}
                        <div className="card-mystic p-8 text-center">
                            <span className="text-5xl mb-4 block">💫</span>
                            <h3 className="font-serif text-xl text-accent-gold mb-4">Transformación Real</h3>
                            <p className="text-text-muted">
                                Mi objetivo no es solo predecir, sino ayudarte a crear
                                el futuro que deseas.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-20 px-4 bg-mystic-gradient text-center relative">
                <div className="absolute inset-0 stars-bg opacity-30" />
                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="font-serif text-3xl md:text-4xl text-accent-gold mb-6">
                        ¿Lista para Comenzar tu Transformación?
                    </h2>
                    <p className="text-text-muted mb-8">
                        Agenda tu primera sesión y da el primer paso hacia la vida que mereces.
                    </p>
                    <Link href="/servicios" className="btn-gold text-lg px-8 py-4 inline-block">
                        Agendar Mi Sesión
                    </Link>
                </div>
            </section>
        </>
    );
}
