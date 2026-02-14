'use client';

import { useState } from 'react';
import { Tag, Calendar, Percent } from 'lucide-react';
import { ApiClient, CreateCouponData } from '@/lib/api';

export default function CuponesAdmin() {
    const [formData, setFormData] = useState<CreateCouponData>({
        code: '',
        discountPercentage: 0,
        expiryDate: '',
    });
    const [isSaving, setIsSaving] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const api = new ApiClient('http://localhost:8080');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!formData.code || formData.discountPercentage <= 0 || !formData.expiryDate) {
            setError('Todos los campos son obligatorios');
            return;
        }

        if (formData.discountPercentage > 100) {
            setError('El descuento no puede ser mayor al 100%');
            return;
        }

        try {
            setIsSaving(true);
            await api.adminCreateCoupon(formData);
            setSuccess(`¡Cupón "${formData.code}" creado exitosamente!`);

            // Limpiar formulario
            setFormData({
                code: '',
                discountPercentage: 0,
                expiryDate: '',
            });
        } catch (err: any) {
            console.error('Error creating coupon:', err);
            setError(err.message || 'Error al crear el cupón');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-2xl space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Crear Cupón de Descuento</h2>
                <p className="text-gray-600 mt-1">
                    Crea cupones para ofrecer descuentos a tus clientes
                </p>
            </div>

            {/* Mensajes */}
            {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-700">
                    {success}
                </div>
            )}

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
                    {error}
                </div>
            )}

            {/* Formulario */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Código del Cupón */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Código del Cupón <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent uppercase"
                                placeholder="VERANO2026"
                                required
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                            Ej: VERANO2026, PRIMERACOMPRA, etc. (se convertirá automáticamente a mayúsculas)
                        </p>
                    </div>

                    {/* Porcentaje de Descuento */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Porcentaje de Descuento <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="number"
                                min="1"
                                max="100"
                                value={formData.discountPercentage || ''}
                                onChange={(e) => setFormData({ ...formData, discountPercentage: parseInt(e.target.value) || 0 })}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                                placeholder="20"
                                required
                            />
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, discountPercentage: 10 })}
                                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                10%
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, discountPercentage: 20 })}
                                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                20%
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, discountPercentage: 50 })}
                                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                50%
                            </button>
                        </div>
                    </div>

                    {/* Fecha de Expiración */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Fecha de Expiración <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="date"
                                value={formData.expiryDate}
                                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                                required
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                            Después de esta fecha, el cupón ya no será válido
                        </p>
                    </div>

                    {/* Vista Previa */}
                    {formData.code && formData.discountPercentage > 0 && (
                        <div className="bg-gradient-to-r from-violet-50 to-amber-50 border-2 border-dashed border-violet-300 rounded-lg p-6">
                            <p className="text-sm text-gray-600 mb-2">Vista Previa:</p>
                            <div className="flex items-center gap-3">
                                <div className="bg-white px-4 py-2 rounded-lg border-2 border-violet-500">
                                    <p className="text-2xl font-bold text-violet-600">{formData.code}</p>
                                </div>
                                <div className="flex-1">
                                    <p className="text-lg font-semibold text-gray-900">
                                        {formData.discountPercentage}% de descuento
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        Válido hasta:{' '}
                                        {formData.expiryDate &&
                                            new Date(formData.expiryDate).toLocaleDateString('es-ES', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Botones */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={() => {
                                setFormData({ code: '', discountPercentage: 0, expiryDate: '' });
                                setError('');
                                setSuccess('');
                            }}
                            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            disabled={isSaving}
                        >
                            Limpiar
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="px-6 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    Creando...
                                </>
                            ) : (
                                'Crear Cupón'
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Información Adicional */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Consejos para cupones</h3>
                <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                    <li>Usa códigos fáciles de recordar como "PRIMERACOMPRA"</li>
                    <li>Los descuentos de 10-20% suelen ser los más efectivos</li>
                    <li>Establece fechas de expiración para crear urgencia</li>
                    <li>Los clientes ingresarán el código durante el proceso de pago</li>
                </ul>
            </div>
        </div>
    );
}
