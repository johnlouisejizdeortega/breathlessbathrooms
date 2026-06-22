export default function AboutSection() {
    return (
        <section id="about" style={{ backgroundColor: '#F8F8F8', padding: '140px 48px' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 80 }}>
                    <span style={{ color: '#000000', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>5.0</span>
                    <div style={{ flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.1)' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 80px', alignItems: 'end' }}>
                    <div>
                        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', color: '#1A1A1A', margin: 0, lineHeight: 1.15 }}>
                            Transforming bathrooms across the region, one home at a time.
                        </h2>
                    </div>

                    <div>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.95rem', lineHeight: 1.85, color: 'rgba(26,26,26,0.65)', margin: '0 0 40px' }}>
                            Breathless Bathrooms was founded on a simple belief: that every homeowner deserves a beautiful, high-quality bathroom — installed with care, finished to perfection, and delivered on budget.
                        </p>
                        <p style={{ fontFamily: 'Roboto, sans-serif', fontSize: '0.875rem', lineHeight: 1.85, color: 'rgba(26,26,26,0.45)', margin: '0 0 48px' }}>
                            With a fully in-house team of skilled installers, tilers, plumbers, and finishers, we manage your project from first consultation to final sign-off. No subcontractors. No passing the buck. Just honest, reliable craftsmanship you can count on.
                        </p>
                        <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 14, color: '#1A1A1A', textDecoration: 'none', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, borderBottom: '1px solid rgba(0,0,0,0.25)', paddingBottom: 8, transition: 'color 0.2s, border-color 0.2s' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#000000'; (e.currentTarget as HTMLAnchorElement).style.borderColor = '#000000'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#1A1A1A'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,0,0,0.25)'; }}>
                            Get in Touch
                            <svg width="16" height="10" viewBox="0 0 24 10" fill="none">
                                <path d="M0 5H22M22 5L17 1M22 5L17 9" stroke="currentColor" strokeWidth="1.5"/>
                            </svg>
                        </a>
                    </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 80, paddingTop: 48, borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                    {['Fully Insured', 'Gas Safe Registered', 'Fixed-Price Quotes', 'In-House Team', 'Workmanship Guarantee', 'Free Consultation'].map(attr => (
                        <span key={attr} style={{ border: '1px solid rgba(0,0,0,0.12)', color: 'rgba(26,26,26,0.5)', padding: '8px 18px', fontFamily: 'Roboto, sans-serif', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{attr}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
