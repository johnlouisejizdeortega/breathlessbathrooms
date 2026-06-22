import { useState } from 'react';

const serviceTypes = ['Bathrooms', 'Wet Rooms', 'Mobility Rooms'] as const;
type ServiceType = typeof serviceTypes[number];

const galleryCounts: Record<ServiceType, number> = { Bathrooms: 6, 'Wet Rooms': 4, 'Mobility Rooms': 3 };

const serviceDetails: Record<ServiceType, { heading: string; body: string }> = {
    Bathrooms: {
        heading: 'Complete Bathroom Installations',
        body: "From a simple refresh to a full suite installation, we manage every aspect — plumbing, tiling, plastering, and finishing — to deliver a bathroom you'll love.",
    },
    'Wet Rooms': {
        heading: 'Bespoke Wet Room Designs',
        body: 'We create watertight, beautifully finished wet rooms with tanked drainage systems, frameless glass, and premium tiling — built to last a lifetime.',
    },
    'Mobility Rooms': {
        heading: 'Accessible Bathroom Solutions',
        body: 'Carefully designed for comfort and safety, our mobility installations include walk-in showers, grab rails, non-slip flooring, and fold-down seating.',
    },
};

function GalleryGrid({ count }: { count: number }) {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12, marginTop: 40 }}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} style={{ aspectRatio: '4/3', backgroundColor: '#F4F4F4', border: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.3)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)')}>
                    <span style={{ color: 'rgba(26,26,26,0.2)', fontSize: 11, fontFamily: 'Roboto, sans-serif', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Photo {i + 1}</span>
                </div>
            ))}
        </div>
    );
}

export default function ToolsSection() {
    const [active, setActive] = useState<ServiceType>('Bathrooms');
    const detail = serviceDetails[active];

    return (
        <section id="services" style={{ backgroundColor: '#F8F8F8', padding: '120px 48px' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 48 }}>
                    <span style={{ color: '#000000', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>1.0</span>
                    <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.1)' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 32 }}>
                    <div>
                        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#1A1A1A', margin: 0, lineHeight: 1.15 }}>
                            {detail.heading}
                        </h2>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.9rem', color: 'rgba(26,26,26,0.5)', marginTop: 16, maxWidth: 480, lineHeight: 1.75 }}>
                            {detail.body}
                        </p>
                    </div>

                    <a href="#contact" style={{ backgroundColor: '#000000', color: '#FFFFFF', padding: '14px 28px', textDecoration: 'none', fontSize: 11, letterSpacing: '0.12em', fontFamily: 'Roboto, sans-serif', textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap', transition: 'opacity 0.2s' }}
                        onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.8')}
                        onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}>
                        Get a Quote
                    </a>
                </div>

                <div style={{ display: 'flex', gap: 0, marginTop: 48, borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                    {serviceTypes.map(type => (
                        <button key={type} onClick={() => setActive(type)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '14px 24px', fontFamily: 'Roboto, sans-serif', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: active === type ? '#000000' : 'rgba(26,26,26,0.4)', borderBottom: `2px solid ${active === type ? '#000000' : 'transparent'}`, marginBottom: -1, transition: 'color 0.2s', fontWeight: active === type ? 500 : 400 }}>
                            {type}
                        </button>
                    ))}
                </div>

                <GalleryGrid count={galleryCounts[active]} />
            </div>
        </section>
    );
}
