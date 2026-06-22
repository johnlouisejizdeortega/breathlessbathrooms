import { useState, useRef, useEffect } from 'react';
import Container from './ui/Container';
import Button from './ui/Button';
import styles from './TestimonialsSection.module.css';

const openFormModal = () => window.dispatchEvent(new Event('openFormModal'));

export type Testimonial = {
    name: string;
    location: string;
    quote: string;
    serviceType?: string;
};

export type TestimonialsSectionProps = {
    eyebrow?: string;
    title: string;
    titleEmphasis?: string;
    subtitle: string;
    googleLogo?: string;
    googleRating?: string;
    socialProofBar?: string;
    testimonials: Testimonial[];
    closingCta?: string;
    closingCtaButton?: string;
};

function TestimonialCard({ t }: { t: Testimonial }) {
    const [expanded, setExpanded] = useState(false);
    const [overflows, setOverflows] = useState(false);
    const quoteRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const el = quoteRef.current;
        if (el) {
            setOverflows(el.scrollHeight > el.clientHeight);
        }
    }, []);

    return (
        <article className={styles.card}>
            <div className={styles.cardHeader}>
                <div className={styles.cardStars} aria-hidden="true">
                    ★★★★★
                </div>
                <div className={styles.verifiedLabel}>Verified Google Review</div>
            </div>
            <p
                ref={quoteRef}
                className={`${styles.quote} ${expanded ? '' : styles.quoteClamped}`}
            >"{t.quote}"</p>
            {(overflows || expanded) && (
                <button
                    className={styles.seeMore}
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                >
                    {expanded ? 'See less ▲' : 'See more ▼'}
                </button>
            )}
            <div className={styles.person}>
                <div>
                    <div className={styles.name}>— {t.name}  |  {t.location}</div>
                    {t.serviceType && <div className={styles.serviceType}>{t.serviceType}</div>}
                </div>
            </div>
        </article>
    );
}

export default function TestimonialsSection({
    eyebrow,
    title,
    titleEmphasis,
    subtitle,
    googleLogo,
    googleRating,
    socialProofBar,
    testimonials,
    closingCta,
    closingCtaButton,
}: TestimonialsSectionProps) {
    // Double the testimonials for seamless infinite loop
    const doubleTestimonials = [...testimonials, ...testimonials];

    return (
        <section className={styles.section} aria-labelledby="testimonials-title">
            <Container>
                <header className={styles.header}>
                    {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
                    <h2 className={styles.title} id="testimonials-title">
                        {title} {titleEmphasis && <span className={styles.emphasis}>{titleEmphasis}</span>}
                    </h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                    {googleLogo && googleRating && (
                        <div className={styles.googleRating}>
                            <img src={googleLogo} alt="Google" className={styles.googleLogo} width="74" height="24" />
                            <div className={styles.ratingText}>{googleRating}</div>
                        </div>
                    )}
                    {socialProofBar && (
                        <div className={styles.socialProofBar}>
                            {socialProofBar}
                        </div>
                    )}
                </header>

                <div className={styles.carouselWrapper}>
                    <div className={styles.carouselTrack}>
                        {doubleTestimonials.map((t, index) => (
                            <div key={`${t.name}-${index}`} className={styles.carouselCard}>
                                <TestimonialCard t={t} />
                            </div>
                        ))}
                    </div>
                </div>

                {closingCta && (
                    <div className={styles.closingCta}>
                        <p className={styles.closingText}>{closingCta}</p>
                        {closingCtaButton && (
                            <Button variant="secondary" onClick={openFormModal} className={styles.ctaButton}>
                                {closingCtaButton}
                            </Button>
                        )}
                    </div>
                )}
            </Container>
        </section>
    );
}
