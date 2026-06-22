const columns = [
    {
        label: 'Craftsmanship',
        heading: 'Built to Last',
        body: 'We only use materials from trusted, premium suppliers. Every joint, every tile, every fitting is installed to the highest standard — because a great bathroom should last for decades, not years.',
        items: ['Premium sanitaryware brands', 'Professional-grade adhesives & grout', 'Full waterproofing on all wet areas', 'Building regulation compliant throughout'],
    },
    {
        label: 'Experience',
        heading: 'Fully Qualified Team',
        body: 'Our installers are fully trained, insured, and Gas Safe or NICEIC registered where applicable. We\'ve completed hundreds of installations and bring that expertise to every project.',
        items: ['Gas Safe Registered', 'Fully insured — public liability & employer', 'Hundreds of installations completed', 'All trades in-house — no subcontractors'],
    },
    {
        label: 'Peace of Mind',
        heading: 'Guaranteed Work',
        body: 'We stand behind everything we do. All installations come with a written workmanship guarantee, and we\'re on hand after completion if you ever have a question or concern.',
        items: ['Written workmanship guarantee', 'Fixed-price quotes — no hidden costs', 'Dedicated point of contact throughout', 'After-care support as standard'],
    },
];

export default function EngineeringSection() {
    return (
        <section id="why-us" style={{ backgroundColor: '#FFFFFF', padding: '120px 48px' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 80 }}>
                    <span style={{ color: '#000000', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>4.0</span>
                    <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.1)' }} />
                </div>

                <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#1A1A1A', margin: '0 0 72px', lineHeight: 1.15 }}>
                    Why Choose Us
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 40 }}>
                    {columns.map(col => (
                        <div key={col.label} style={{ borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: 36 }}>
                            <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#000000', fontWeight: 500 }}>{col.label}</span>
                            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.2rem', fontWeight: 600, color: '#1A1A1A', margin: '16px 0 16px' }}>{col.heading}</h3>
                            <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.875rem', lineHeight: 1.8, color: 'rgba(26,26,26,0.55)', margin: '0 0 28px' }}>{col.body}</p>
                            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {col.items.map(item => (
                                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                                        <span style={{ width: 4, height: 4, backgroundColor: '#000000', borderRadius: '50%', flexShrink: 0, marginTop: 6 }} />
                                        <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: 12, color: 'rgba(26,26,26,0.6)', letterSpacing: '0.03em', lineHeight: 1.6 }}>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
