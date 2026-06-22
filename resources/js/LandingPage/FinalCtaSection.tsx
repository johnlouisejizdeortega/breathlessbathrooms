import Container from './ui/Container';
import styles from './FinalCtaSection.module.css';
import { Check, Phone } from 'lucide-react';

const openFormModal = () => window.dispatchEvent(new Event('openFormModal'));

export type FinalCtaSectionProps = {
    title: string;
    titleEmphasis?: string;
    subtitle: string;
    copy?: string;
    primaryCta: string;
    phoneCta: string;
    phoneDisplay?: string;
    trustBadges: string[];
};

export default function FinalCtaSection({
    title,
    titleEmphasis,
    subtitle,
    copy,
    primaryCta,
    phoneCta,
    phoneDisplay,
    trustBadges,
}: FinalCtaSectionProps) {
    return (
        <section className={styles.section} aria-labelledby="final-cta-title">
            <Container>
                <div className={styles.inner}>
                    <h2 className={styles.title} id="final-cta-title">
                        {title} {titleEmphasis && <span className={styles.emphasis}>{titleEmphasis}</span>}
                    </h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                    {copy && <p className={styles.copy}>{copy}</p>}

                    <div className={styles.ctaRow}>
                        <button className={styles.primary} onClick={openFormModal}>
                            {primaryCta}
                        </button>
                        <a className={styles.secondary} href={`tel:${phoneCta}`}>
                            <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                            <span>Call: {phoneDisplay || phoneCta}</span>
                        </a>
                    </div>

                    <div className={styles.badges} aria-label="Trust badges">
                        {trustBadges.map((b) => (
                            <div key={b} className={styles.badge}>
                                <Check size={16} strokeWidth={3} aria-hidden="true" className={styles.badgeIcon} />
                                <span>{b}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
