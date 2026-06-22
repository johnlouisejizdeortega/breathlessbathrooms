import { Head } from '@inertiajs/react';
import TelkomNavbar from '@/Telkom/TelkomNavbar';
import TelkomHero from '@/Telkom/TelkomHero';
import CompetenciesSection from '@/Telkom/CompetenciesSection';
import ToolsSection from '@/Telkom/ToolsSection';
import ProductsSection from '@/Telkom/ProductsSection';
import MachineParkSection from '@/Telkom/MachineParkSection';
import EngineeringSection from '@/Telkom/EngineeringSection';
import AboutSection from '@/Telkom/AboutSection';
import TelkomFooter from '@/Telkom/TelkomFooter';

export default function Welcome() {
    return (
        <>
            <Head title="Breathless Bathrooms — Premium Bathroom Installations">
                <meta name="description" content="Breathless Bathrooms — Expert bathroom, wet room, and mobility room installations. We manage every step from plumbing and tiling to plastering and finishing touches." />
                <meta property="og:title" content="Breathless Bathrooms — Premium Bathroom Installations" />
                <style>{`
                    html { scroll-behavior: smooth; }
                    ::-webkit-scrollbar { width: 8px; }
                    ::-webkit-scrollbar-track { background: rgba(0,0,0,0.04); }
                    ::-webkit-scrollbar-thumb { background: #000000; border-radius: 24px; }
                    ::-webkit-scrollbar-thumb:hover { background: #333333; }
                    * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
                `}</style>
            </Head>

            <div style={{ backgroundColor: '#FFFFFF', color: '#1A1A1A', minHeight: '100vh' }}>
                <TelkomNavbar />

                <main>
                    <TelkomHero />
                    <CompetenciesSection />
                    <ToolsSection />
                    <ProductsSection />
                    <MachineParkSection />
                    <EngineeringSection />
                    <AboutSection />
                </main>

                <TelkomFooter />
            </div>
        </>
    );
}
