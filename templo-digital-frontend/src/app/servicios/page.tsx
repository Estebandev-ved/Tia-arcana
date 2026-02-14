'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api, Service } from '@/lib/api';

const categories = ['Todos', 'Relaciones', 'Orientación', 'Bienestar', 'Espiritual', 'Prosperidad'];

// Mapeo de iconos por nombre de servicio
const SERVICE_ICONS: Record<string, string> = {
    'Armonización de Relaciones': '💕',
    'Lectura de Energías': '🔮',
    'Orientación Personal': '✨',
    'Limpieza Energética': '🌿',
    'Conexión con Ancestros': '🌙',
    'Ritual de Prosperidad': '💫',
};

export default function ServiciosPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todos');

    useEffect(() => {
        async function fetchServices() {
            try {
                const data = await api.getServices();
                setServices(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar servicios');
            } finally {
                setLoading(false);
            }
        }
        fetchServices();
    }, []);

    const getServiceIcon = (serviceName: string) => {
        return SERVICE_ICONS[serviceName] || '🔮';
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 px-4 bg-mystic-gradient overflow-hidden">
                <div className="particles" />
                <div className="absolute inset-0 stars-bg opacity-40" />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 fade-in">
                        <span className="shimmer">Servicios de Orientación</span>
                    </h1>
                    <p className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto fade-in">
                        Cada sesión es un encuentro sagrado diseñado para brindarte claridad,
                        paz y las herramientas para transformar tu vida.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 px-4 bg-secondary">
                <div className="max-w-6xl mx-auto">
                    {/* Categories Filter */}
                    <div id="tour-filters" className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm border transition-all duration-300
                  ${selectedCategory === category
                                        ? 'bg-mystic border-mystic'
                                        : 'border-mystic/50 text-text-light hover:bg-mystic hover:border-mystic'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Loading state */}
                    {loading && (
                        <div className="text-center py-16">
                            <div className="inline-block animate-spin h-12 w-12 border-4 border-accent-purple border-t-transparent rounded-full"></div>
                            <p className="text-text-muted mt-4">Cargando servicios...</p>
                        </div>
                    )}

                    {/* Error state */}
                    {error && (
                        <div className="text-center py-16">
                            <p className="text-red-400 mb-4">{error}</p>
                            <button onClick={() => window.location.reload()} className="btn-mystic">
                                Reintentar
                            </button>
                        </div>
                    )}

                    {/* Services Grid */}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service, index) => (
                                <div
                                    key={service.id}
                                    id={index === 0 ? "tour-service-card" : undefined}
                                    className="card-mystic p-8 group scale-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    {/* Icon with glow */}
                                    <div className="relative mb-6 inline-block">
                                        <span className="text-5xl block float group-hover:animate-none">
                                            {getServiceIcon(service.commercialName)}
                                        </span>
                                        <div className="absolute inset-0 bg-accent-purple/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="font-serif text-xl text-accent-cream mb-3 group-hover:text-accent-fuchsia transition-colors">
                                        {service.commercialName}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-text-muted text-sm mb-4 line-clamp-3">
                                        {service.description || 'Sesión personalizada de orientación espiritual'}
                                    </p>

                                    {/* Price */}
                                    <div className="flex justify-between items-center mb-6 text-sm">
                                        <span className="text-accent-gold font-semibold text-lg">
                                            ${service.price.toLocaleString('es-CO')} {service.currency || 'COP'}
                                        </span>
                                    </div>

                                    {/* CTA Button */}
                                    <Link
                                        href={`/reservar/${service.id}`}
                                        className="btn-mystic w-full text-center block"
                                        id={index === 0 ? "tour-book-btn" : undefined}
                                    >
                                        Reservar Sesión
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-primary relative overflow-hidden">
                <div className="particles" />
                <div className="relative z-10 max-w-2xl mx-auto text-center">
                    <h2 className="font-serif text-3xl md:text-4xl text-accent-cream mb-4">
                        ¿No sabes cuál elegir?
                    </h2>
                    <p className="text-text-muted mb-8">
                        Agenda una consulta inicial gratuita de 15 minutos y te ayudo a
                        encontrar el servicio perfecto para tu situación.
                    </p>
                    <Link href="/contacto" className="btn-gold">
                        Consulta Gratuita
                    </Link>
                </div>
            </section>
        </div>
    );
}
