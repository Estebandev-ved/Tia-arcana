import Hero from '@/components/sections/Hero';
import LeadMagnetForm from '@/components/sections/LeadMagnetForm';
import ServicesPreview from '@/components/sections/ServicesPreview';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import DailyCard from '@/components/features/DailyCard';


export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Daily Card Section */}
      <section className="py-24 px-4 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="text-accent-gold text-sm uppercase tracking-widest mb-2 block">
            Energía del Día
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
            Descubre tu Mensaje Arcano
          </h2>
          <p className="text-text-muted mb-12 max-w-2xl mx-auto">
            Las cartas tienen un mensaje especial para ti hoy. Tómate un momento, respira profundo y haz clic para revelar la guía que el universo te envía.
          </p>

          <DailyCard />
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-20 px-4 bg-mystic-gradient relative">
        <div className="absolute inset-0 stars-bg opacity-40" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text content */}
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-accent-gold mb-4">
                Inicia tu Semana con Energía Positiva
              </h2>
              <p className="text-text-muted mb-6">
                Cada lunes recibe en tu correo una guía energética exclusiva con
                rituales simples para atraer armonía, abundancia y claridad a tu vida.
              </p>
              <ul className="space-y-3 text-text-light">
                <li className="flex items-center gap-3">
                  <span className="text-accent-gold">✓</span>
                  Rituales sencillos de 5 minutos
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent-gold">✓</span>
                  Meditaciones guiadas
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent-gold">✓</span>
                  Consejos energéticos personalizados
                </li>
              </ul>
            </div>

            {/* Lead Magnet Form */}
            <LeadMagnetForm />
          </div>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="py-20 px-4 bg-secondary">
        <TestimonialsSection />
      </section>


      {/* Final CTA */}
      <section className="py-20 px-4 bg-primary text-center relative overflow-hidden">
        <div className="absolute inset-0 stars-bg opacity-30" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="text-5xl mb-6 block">🌟</span>
          <h2 className="font-serif text-3xl md:text-4xl text-accent-gold mb-4">
            ¿Lista para Transformar tu Vida?
          </h2>
          <p className="text-text-muted mb-8">
            Agenda tu primera sesión y comienza tu camino hacia la armonía interior.
          </p>
          <a href="/servicios" className="btn-gold text-lg px-8 py-4 inline-block">
            Agendar Mi Sesión
          </a>
        </div>
      </section>
    </>
  );
}
