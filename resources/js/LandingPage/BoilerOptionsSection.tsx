import Container from './ui/Container';
import styles from './BoilerOptionsSection.module.css';
import { Check, Phone } from 'lucide-react';

const openFormModal = () => window.dispatchEvent(new Event('openFormModal'));

export type BoilerOption = {
    label?: string;
    icon?: string;
    image?: string;
    imageMaxWidth?: string;
    brand: string;
    model: string;
    description: string;
    bullets: string[];
    ctaNote?: string;
};

export type BoilerOptionsSectionProps = {
    eyebrow?: string;
    title: string;
    titleEmphasis?: string;
    subtitle: string;
    options: BoilerOption[];
    trustBar?: string;
    bottomCta?: {
        title: string;
        description: string;
        primaryButton: string;
        phone: string;
    };
};

export default function BoilerOptionsSection({
    eyebrow,
    title,
    titleEmphasis,
    subtitle,
    options,
    trustBar,
    bottomCta,
}: BoilerOptionsSectionProps) {
    return (
        <section className={styles.section} aria-labelledby="boiler-options-title">
            <Container>
                <header className={styles.header}>
                    {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
                    <h2 className={styles.title} id="boiler-options-title">
                        {title} {titleEmphasis && <span className={styles.emphasis}>{titleEmphasis}</span>}
                    </h2>
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </header>

                <div className={styles.grid}>
                    {options.map((o) => (
                        <article key={`${o.brand}-${o.model}`} className={styles.card}>
                            {o.label && <div className={styles.label}>{o.label}</div>}
                            {o.image && (
                                <img
                                    src={o.image}
                                    alt={o.brand}
                                    className={styles.boilerImage}
                                    style={o.imageMaxWidth ? { maxWidth: o.imageMaxWidth } : undefined}
                                    loading="lazy"
                                    width="320"
                                    height="320"
                                />
                            )}
                            {o.icon && !o.image && <div className={styles.icon}>{o.icon}</div>}

                            <div className={styles.cardTop}>
                                <h3 className={styles.brand}>{o.brand}</h3>
                                <p className={styles.model}>{o.model}</p>
                                <p className={styles.description}>{o.description}</p>
                            </div>

                            <ul className={styles.list}>
                                {o.bullets.map((b, idx) => (
                                    <li key={idx} className={styles.li}>
                                        <span className={styles.tick} aria-hidden="true">
                                            <Check size={16} strokeWidth={3} />
                                        </span>
                                        <span>{b}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className={styles.ctaWrapper}>
                                <button className={styles.cta} onClick={openFormModal}>
                                    Get My Free Quote →
                                </button>
                                {o.ctaNote && <p className={styles.ctaNote}>{o.ctaNote}</p>}
                            </div>
                        </article>
                    ))}
                </div>

                {trustBar && (
                    <div className={styles.trustBar}>
                        {trustBar}
                    </div>
                )}

                {bottomCta && (
                    <div className={styles.bottomCta}>
                        <h3 className={styles.bottomCtaTitle}>{bottomCta.title}</h3>
                        <p className={styles.bottomCtaDesc}>{bottomCta.description}</p>
                        <div className={styles.bottomCtaActions}>
                            <button className={styles.bottomCtaButton} onClick={openFormModal}>
                                {bottomCta.primaryButton}
                            </button>
                            <a className={styles.bottomCtaPhone} href={`tel:${bottomCta.phone.replace(/\s/g, '')}`}>
                                <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                                <span>Call: {bottomCta.phone}</span>
                            </a>
                        </div>
                    </div>
                )}
            </Container>
        </section>
    );
}
