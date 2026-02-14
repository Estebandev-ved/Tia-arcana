'use client';

import { useEffect, useState } from 'react';
import { Check, X, Star } from 'lucide-react';
import { ApiClient, Testimonial } from '@/lib/api';

export default function TestimoniosAdmin() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('pending');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [processingId, setProcessingId] = useState<number | null>(null);

    const api = new ApiClient('http://localhost:8080');

    useEffect(() => {
        loadTestimonials();
    }, []);

    const loadTestimonials = async () => {
        try {
            setIsLoading(true);
            const data = await api.adminGetAllTestimonials();
            setTestimonials(data);
        } catch (err) {
            console.error('Error loading testimonials:', err);
            setError('Error al cargar testimonios');
        } finally {
            setIsLoading(false);
        }
    };

    const handleApprove = async (id: number) => {
        try {
            setProcessingId(id);
            await api.adminApproveTestimonial(id);
            await loadTestimonials();
        } catch (err) {
            console.error('Error approving testimonial:', err);
            alert('Error al aprobar el testimonial');
        } finally {
            setProcessingId(null);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Estás segura de eliminar este testimonial?')) return;

        try {
            setProcessingId(id);
            await api.adminDeleteTestimonial(id);
            await loadTestimonials();
        } catch (err) {
            console.error('Error deleting testimonial:', err);
            alert('Error al eliminar el testimonial');
        } finally {
            setProcessingId(null);
        }
    };

    const filteredTestimonials = testimonials.filter((t) => {
        if (filter === 'pending') return !t.approved;
        if (filter === 'approved') return t.approved;
        return true;
    });

    const pendingCount = testimonials.filter((t) => !t.approved).length;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-600">{error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Moderación de Testimonios</h2>
                <p className="text-gray-600 mt-1">
                    Aprueba o rechaza los testimonios de tus clientes
                </p>
            </div>

            {/* Filtros */}
            <div className="flex items-center gap-2">
                <button
                    onClick={() => setFilter('pending')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'pending'
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Pendientes ({pendingCount})
                </button>
                <button
                    onClick={() => setFilter('approved')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'approved'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Aprobados
                </button>
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'all'
                        ? 'bg-violet-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Todos
                </button>
            </div>

            {/* Grid de Testimonios */}
            {filteredTestimonials.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                    <p className="text-gray-500">
                        {filter === 'pending' && 'No hay testimonios pendientes'}
                        {filter === 'approved' && 'No hay testimonios aprobados'}
                        {filter === 'all' && 'No hay testimonios'}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTestimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className={`bg-white rounded-lg border-2 p-6 transition-all ${testimonial.approved
                                ? 'border-green-200 bg-green-50/30'
                                : 'border-amber-200 bg-amber-50/30'
                                }`}
                        >
                            {/* Badge de estado */}
                            <div className="flex items-center justify-between mb-4">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-medium ${testimonial.approved
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-amber-100 text-amber-700'
                                        }`}
                                >
                                    {testimonial.approved ? 'Aprobado' : 'Pendiente'}
                                </span>

                                {/* Estrellas */}
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < testimonial.rating
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Cliente */}
                            <h3 className="font-semibold text-gray-900 mb-2">
                                {testimonial.clientName}
                            </h3>

                            {/* Contenido */}
                            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4">
                                {testimonial.content}
                            </p>

                            {/* Acciones */}
                            <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                                {!testimonial.approved && (
                                    <button
                                        onClick={() => handleApprove(testimonial.id)}
                                        disabled={processingId === testimonial.id}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                                    >
                                        <Check className="w-4 h-4" />
                                        Aprobar
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(testimonial.id)}
                                    disabled={processingId === testimonial.id}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                                >
                                    <X className="w-4 h-4" />
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
