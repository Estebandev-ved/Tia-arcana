import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import AppLayout from "@/components/layout/AppLayout";
import { TutorialProvider } from "@/lib/tutorial-context";
import TutorialOverlay from "@/components/tutorial/TutorialOverlay";
import { AccessibilityProvider } from "@/lib/accessibility-context";
import AccessibilityMenu from "@/components/layout/AccessibilityMenu";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  title: "Tía Arcana | Guía Espiritual y Consejera Energética",
  description: "Descubre tu camino hacia la armonía interior con sesiones personalizadas de orientación espiritual. Armonización de relaciones, lectura de energías y orientación personal.",
  keywords: "tarot, guía espiritual, consejería energética, armonización, lectura de energías, bienestar personal",
  openGraph: {
    title: "Tía Arcana | Guía Espiritual",
    description: "Sesiones personalizadas de orientación espiritual para tu bienestar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen flex flex-col">
        <AccessibilityProvider>
          <AuthProvider>
            <TutorialProvider>
              <AppLayout>
                {children}
              </AppLayout>
              <TutorialOverlay />
              <AccessibilityMenu />
              <WhatsAppButton />
            </TutorialProvider>
          </AuthProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
