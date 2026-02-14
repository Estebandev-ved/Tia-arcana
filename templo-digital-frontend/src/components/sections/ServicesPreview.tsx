'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api, Service } from '@/lib/api';

export default function ServicesPreview() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchServices() {
            try {
                const data = await api.getServices();
                // Mostrar solo los primeros 3 servicios en el preview
                setServices(data.slice(0, 3));
            } catch (error) {
                console.error('Error al cargar servicios:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchServices();
    }, []);

    const getServiceIcon = (serviceName: string) => {
        const icons: Record<string, string> = {
            'Armonización de Relaciones': '💕',
            'Lectura de Energías': '🔮',
            'Orientación Personal': '✨',
            'Limpieza Energética': '🌿',
            'Conexión con Ancestros': '🌙',
            'Ritual de Prosperidad': '💫',
        };
        return icons[serviceName] || '🔮';
    };

    if (loading) {
        return (
            <section className="py-20 px-4 bg-secondary">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="inline-block animate-spin h-12 w-12 border-4 border-accent-purple border-t-transparent rounded-full"></div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 px-4 bg-secondary">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                        <span className="shimmer">Servicios Energéticos</span>
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Cada servicio está diseñado con amor para ayudarte en tu camino personal
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {services.map((service, index) => (
                        <Link
                            key={service.id}
                            href={`/reservar/${service.id}`}
                            className="card-mystic p-8 text-center group scale-in hover:scale-105 transition-transform"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="text-5xl mb-4 float">{getServiceIcon(service.commercialName)}</div>
                            <h3 className="font-serif text-xl text-accent-cream mb-3 group-hover:text-accent-fuchsia transition-colors">
                                {service.commercialName}
                            </h3>
                            <p className="text-text-muted text-sm mb-4 line-clamp-2">
                                {service.description || 'Sesión de orientación espiritual'}
                            </p>
                            <p className="text-accent-gold font-semibold">
                                Desde ${service.price.toLocaleString('es-CO')} {service.currency || 'COP'}
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/servicios" className="btn-mystic">
                        Ver Todos los Servicios
                    </Link>
                </div>
            </div>
        </section>
    );
}
