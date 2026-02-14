import Link from 'next/link';

export default function TerminosPage() {
    return (
        <>
            <section className="py-16 px-4 bg-mystic-gradient relative">
                <div className="absolute inset-0 stars-bg opacity-40" />
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="font-serif text-4xl md:text-5xl text-accent-gold text-center mb-4">
                        Términos y Condiciones
                    </h1>
                    <p className="text-text-muted text-center">
                        Última actualización: Enero 2026
                    </p>
                </div>
            </section>

            <section className="py-16 px-4 bg-secondary">
                <div className="max-w-4xl mx-auto">
                    <div className="card-mystic p-8 space-y-8">

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">1. Aceptación de los Términos</h2>
                            <p className="text-text-muted">
                                Al acceder y utilizar los servicios de La Tía Arcana, aceptas estos términos y condiciones
                                en su totalidad. Si no estás de acuerdo con alguna parte de estos términos, no debes
                                utilizar nuestros servicios.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">2. Descripción de los Servicios</h2>
                            <p className="text-text-muted mb-4">
                                La Tía Arcana ofrece servicios de orientación espiritual, incluyendo pero no limitado a:
                            </p>
                            <ul className="text-text-muted space-y-2 list-disc pl-6">
                                <li>Sesiones de lectura de tarot</li>
                                <li>Armonización de relaciones</li>
                                <li>Orientación personal y espiritual</li>
                                <li>Rituales de limpieza energética</li>
                                <li>Acceso a materiales y grabaciones exclusivas</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">3. Naturaleza de los Servicios</h2>
                            <p className="text-text-muted">
                                <strong className="text-accent-gold">Importante:</strong> Nuestros servicios son de naturaleza
                                espiritual y orientativa. No constituyen asesoría médica, psicológica, legal o financiera
                                profesional. Si necesitas ayuda profesional en estas áreas, te recomendamos consultar
                                con un profesional certificado.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">4. Reservas y Pagos</h2>
                            <ul className="text-text-muted space-y-3 list-disc pl-6">
                                <li>Las reservas deben pagarse en su totalidad antes de la sesión.</li>
                                <li>Los precios están expresados en Pesos Colombianos (COP) e incluyen impuestos.</li>
                                <li>Aceptamos pagos a través de PSE, tarjetas de crédito/débito y Nequi.</li>
                                <li>Una vez realizado el pago, recibirás una confirmación por correo electrónico.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">5. Política de Cancelación</h2>
                            <ul className="text-text-muted space-y-3 list-disc pl-6">
                                <li>Puedes cancelar o reprogramar tu cita hasta 24 horas antes sin penalización.</li>
                                <li>Las cancelaciones con menos de 24 horas de anticipación no son reembolsables.</li>
                                <li>En caso de fuerza mayor, se evaluará cada caso individualmente.</li>
                                <li>La Tía Arcana se reserva el derecho de cancelar o reprogramar sesiones, ofreciendo
                                    reembolso completo o reprogramación sin costo.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">6. Grabaciones de Sesiones</h2>
                            <p className="text-text-muted">
                                Si adquieres la grabación de tu sesión, esta es para uso personal únicamente.
                                Está prohibida su distribución, venta o publicación sin autorización expresa.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">7. Propiedad Intelectual</h2>
                            <p className="text-text-muted">
                                Todo el contenido del sitio web, incluyendo textos, gráficos, logos, iconos,
                                imágenes y software, es propiedad de La Tía Arcana y está protegido por las
                                leyes de propiedad intelectual.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">8. Limitación de Responsabilidad</h2>
                            <p className="text-text-muted">
                                La Tía Arcana no será responsable por decisiones que tomes basándote en la información
                                proporcionada durante las sesiones. Tú eres responsable de tus propias decisiones y acciones.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">9. Modificaciones</h2>
                            <p className="text-text-muted">
                                Nos reservamos el derecho de modificar estos términos en cualquier momento.
                                Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-serif text-2xl text-accent-gold mb-4">10. Contacto</h2>
                            <p className="text-text-muted">
                                Para cualquier consulta sobre estos términos, contáctanos en:{' '}
                                <a href="mailto:legal@latiarcana.com" className="text-accent-gold hover:underline">
                                    legal@latiarcana.com
                                </a>
                            </p>
                        </div>

                    </div>

                    <div className="text-center mt-8">
                        <Link href="/" className="text-accent-gold hover:underline">
                            ← Volver al inicio
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
