'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ExitIntentPopup from './ExitIntentPopup';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminLength = pathname?.startsWith('/admin');

    return (
        <>
            {!isAdminLength && <Navbar />}
            <main className={`flex-grow ${!isAdminLength ? 'pt-20' : ''}`}>
                {children}
            </main>
            {!isAdminLength && (
                <>
                    <WhatsAppButton />
                    <ExitIntentPopup />
                    <Footer />
                </>
            )}
        </>
    );
}
