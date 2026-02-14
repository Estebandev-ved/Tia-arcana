'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Testimonial {
    id: number;
    name: string;
    location: string;
    service: string;
    rating: number;
    text: string;
    date: string;
}

export default function TestimoniosPage() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);

    // Sample testimonials - in production these would come from API
    const sampleTestimonials: Testimonial[] = [
        {
            id: 1,
            name: 'María Elena',
            location: 'Bogotá, Colombia',
            service: 'Armonización de Relaciones',
            rating: 5,
            text: 'La sesión con la Tía Arcana fue transformadora. Después de años de conflictos con mi pareja, por fin encontramos el camino hacia la comunicación y el entendimiento. Los rituales que nos recomendó fueron sencillos pero muy poderosos.',
            date: 'Enero 2026',
        },
        {
            id: 2,
            name: 'Carolina P.',
            location: 'Medellín, Colombia',
            service: 'Orientación Personal',
            rating: 5,
            text: 'Estaba en un momento de mucha incertidumbre laboral. La lectura me dio la claridad que necesitaba para tomar decisiones importantes. Un mes después conseguí el trabajo de mis sueños.',
            date: 'Diciembre 2025',
        },
        {
            id: 3,
            name: 'Lucía M.',
            location: 'Cali, Colombia',
            service: 'Lectura de Energías',
            rating: 5,
            text: 'Increíble la precisión de la lectura. La Tía Arcana pudo ver situaciones de mi vida que nadie más conocía. Me sentí escuchada y comprendida durante toda la sesión.',
            date: 'Diciembre 2025',
        },
        {
            id: 4,
            name: 'Andrea G.',
            location: 'Barranquilla, Colombia',
            service: 'Limpieza Energética',
            rating: 5,
            text: 'Mi casa se sentía pesada desde hace meses. Después del ritual de limpieza que hicimos juntas, todo cambió. La energía fluye diferente y todos en casa lo notamos.',
            date: 'Noviembre 2025',
        },
        {
            id: 5,
            name: 'Sandra R.',
            location: 'Cartagena, Colombia',
            service: 'Armonización de Relaciones',
            rating: 5,
            text: 'Después de mi divorcio pensé que nunca volvería a confiar en el amor. La Tía Arcana me ayudó a sanar heridas profundas y hoy estoy abierta a nuevas oportunidades.',
            date: 'Noviembre 2025',
        },
        {
            id: 6,
            name: 'Patricia L.',
            location: 'Bucaramanga, Colombia',
            service: 'Orientación Personal',
            rating: 5,
            text: 'Las sesiones con la Tía Arcana se han convertido en parte esencial de mi bienestar mensual. Siempre me ayuda a ver las cosas desde otra perspectiva.',
            date: 'Octubre 2025',
        },
    ];

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setTestimonials(sampleTestimonials);
            setLoading(false);
        }, 500);
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="py-16 px-4 bg-mystic-gradient relative">
                <div className="absolute inset-0 stars-bg opacity-40" />
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h1 className="font-serif text-4xl md:text-5xl text-accent-gold mb-4">
                        Testimonios
                    </h1>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">
                        Historias reales de transformación y sanación de nuestra comunidad.
                    </p>

                    {/* Stats */}
                    <div className="flex flex-wrap justify-center gap-8 mt-8">
                        <div className="text-center">
                            <span className="text-4xl font-bold text-accent-gold">500+</span>
                            <p className="text-text-muted text-sm">Clientes Satisfechos</p>
                        </div>
                        <div className="text-center">
                            <span className="text-4xl font-bold text-accent-gold">4.9</span>
                            <p className="text-text-muted text-sm">Calificación Promedio</p>
                        </div>
                        <div className="text-center">
                            <span className="text-4xl font-bold text-accent-gold">10+</span>
                            <p className="text-text-muted text-sm">Años de Experiencia</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="py-16 px-4 bg-secondary">
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin h-12 w-12 border-4 border-accent-purple border-t-transparent rounded-full"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.id} className="card-mystic p-6">
                                    {/* Rating */}
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <span key={i} className="text-accent-gold">★</span>
                                        ))}
                                    </div>

                                    {/* Text */}
                                    <p className="text-text-light mb-6 italic">
                                        &ldquo;{testimonial.text}&rdquo;
                                    </p>

                                    {/* Author */}
                                    <div className="border-t border-border-subtle pt-4">
                                        <p className="text-accent-gold font-semibold">{testimonial.name}</p>
                                        <p className="text-text-muted text-sm">{testimonial.location}</p>
                                        <p className="text-accent-purple text-sm mt-1">{testimonial.service}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 px-4 bg-primary text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="font-serif text-3xl text-accent-gold mb-4">
                        ¿Lista para Escribir tu Propia Historia?
                    </h2>
                    <p className="text-text-muted mb-8">
                        Únete a las cientos de personas que han transformado sus vidas.
                    </p>
                    <Link href="/servicios" className="btn-gold inline-block">
                        Ver Servicios
                    </Link>
                </div>
            </section>
        </>
    );
}
