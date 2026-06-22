import Button from './ui/Button';
import Container from './ui/Container';
import styles from './HeroSection.module.css';
import { Check } from 'lucide-react';

const openFormModal = () => window.dispatchEvent(new Event('openFormModal'));

export type HeroSectionProps = {
    badgeLeft: string;
    badgeRight: string;
    headlineTop: string;
    headlineEmphasis: string;
    subheadline: string;
    callPhone: string;
    callPhoneDisplay: string;
    quoteCtaLabel: string;
    formTitle: string;
    formSubtitle: string;
};

export default function HeroSection({
    badgeLeft,
    badgeRight,
    headlineTop,
    headlineEmphasis,
    subheadline,
    callPhone,
    callPhoneDisplay,
    quoteCtaLabel,
}: HeroSectionProps) {
    return (
        <section className={styles.section} aria-label="Hero">
            {/* Decorative background boiler images */}
            <img src="/images/Logic_System_IE_Front_Facing.webp"             aria-hidden="true" className={`${styles.bgBoiler} ${styles.bgBoiler1}`} alt="" width="250" height="313" />
            <img src="/images/gas-boiler-vaillant-vmw-23cs-1-5-cf-ecotec-plus-removebg-preview.webp" aria-hidden="true" className={`${styles.bgBoiler} ${styles.bgBoiler2}`} alt="" width="300" height="300" />
            <img src="/images/WorcesterBoschGreenstarBoiler.webp"             aria-hidden="true" className={`${styles.bgBoiler} ${styles.bgBoiler3}`} alt="" width="200" height="333" />
            <Container>
                <div className={styles.grid}>
                    <div className={styles.left}>
                        <div className={styles.badges}>
                            <span className={styles.badgePremium}>{badgeLeft}</span>
                            <span className={styles.badgeSoft}>{badgeRight}</span>
                        </div>

                        <h1 className={styles.title}>
                            {headlineTop}{' '}
                            {headlineEmphasis && <span className={styles.titleEmphasis}>{headlineEmphasis}</span>}
                        </h1>

                        <p className={styles.subtitle}>{subheadline}</p>

                        <div className={styles.ctaRow}>
                            <Button href={`tel:${callPhone}`} variant="secondary">
                                Call: {callPhoneDisplay}
                            </Button>
                            <Button onClick={openFormModal} variant="primary">
                                {quoteCtaLabel}
                            </Button>
                        </div>

                        <div className={styles.trustRow} aria-label="Trust badges">
                            {[
                                '1-Year Workmanship Guarantee',
                                'Free Power Flush Included',
                                'Up to 15-Year Manufacturer Warranty',
                                'Fixed-Price Guarantee',
                            ].map((label) => (
                                <div key={label} className={styles.trustPill}>
                                    <span className={styles.check} aria-hidden="true">
                                        <Check size={14} strokeWidth={3} />
                                    </span>
                                    <span>{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
