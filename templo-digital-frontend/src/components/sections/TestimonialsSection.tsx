'use client';

import { useEffect, useState } from 'react';
import { api, Testimonial } from '@/lib/api';

export default function TestimonialsSection() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTestimonials() {
            try {
                const data = await api.getActiveTestimonials();
                setTestimonials(data.slice(0, 2)); // Mostrar solo 2
            } catch (error) {
                console.error('Error cargando testimonios:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchTestimonials();
    }, []);

    const renderStars = (rating: number) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto text-center">
                <div className="inline-block animate-spin h-12 w-12 border-4 border-accent-purple border-t-transparent rounded-full"></div>
            </div>
        );
    }

    if (testimonials.length === 0) {
        return (
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-serif text-3xl md:text-4xl text-accent-gold mb-12">
                    Lo que Dicen Nuestros Clientes
                </h2>
                <p className="text-text-muted">Próximamente testimonios de nuestros clientes.</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-accent-gold mb-12">
                Lo que Dicen Nuestros Clientes
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="card-mystic p-6 text-left">
                        <div className="text-accent-gold mb-2">
                            {renderStars(testimonial.rating)}
                        </div>
                        <p className="text-text-muted italic mb-4">
                            "{testimonial.content}"
                        </p>
                        <p className="text-accent-gold font-semibold">
                            — {testimonial.clientName}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
