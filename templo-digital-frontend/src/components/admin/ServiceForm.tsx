'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ApiClient, Service } from '@/lib/api';

interface ServiceFormProps {
    service: Service | null;
    onClose: () => void;
    onSuccess: () => void;
}

export default function ServiceForm({ service, onClose, onSuccess }: ServiceFormProps) {
    const [formData, setFormData] = useState({
        commercialName: '',
        internalName: '',
        description: '',
        price: 0,
    });
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    const api = new ApiClient('http://localhost:8080');

    useEffect(() => {
        if (service) {
            setFormData({
                commercialName: service.commercialName,
                internalName: service.internalName || '',
                description: service.description || '',
                price: service.price,
            });
        }
    }, [service]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!formData.commercialName || formData.price <= 0) {
            setError('El nombre comercial y el precio son obligatorios');
            return;
        }

        try {
            setIsSaving(true);

            if (service) {
                // Editar
                await api.adminUpdateService(service.id, formData);
            } else {
                // Crear
                await api.adminCreateService(formData as Omit<Service, 'id'>);
            }

            onSuccess();
        } catch (err: any) {
            console.error('Error saving service:', err);
            setError(err.message || 'Error al guardar el servicio');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900">
                        {service ? 'Editar Servicio' : 'Nuevo Servicio'}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Nombre Comercial */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre Comercial <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.commercialName}
                            onChange={(e) => setFormData({ ...formData, commercialName: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                            placeholder="Ej: Lectura de Tarot"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Nombre que verán tus clientes
                        </p>
                    </div>

                    {/* Nombre Interno */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre Interno
                        </label>
                        <input
                            type="text"
                            value={formData.internalName}
                            onChange={(e) => setFormData({ ...formData, internalName: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                            placeholder="Ej: tarot_30min"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Para tu referencia interna (opcional)
                        </p>
                    </div>

                    {/* Descripción */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Descripción
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
                            placeholder="Describe el servicio que ofreces..."
                        />
                    </div>

                    {/* Precio */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Precio (USD) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                            placeholder="0.00"
                            required
                        />
                    </div>

                    {/* Botones */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            disabled={isSaving}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="px-6 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    Guardando...
                                </>
                            ) : (
                                service ? 'Actualizar' : 'Crear Servicio'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
