import Container from './ui/Container';
import Button from './ui/Button';
import styles from './LandingPageHeader.module.css';

export type LandingPageHeaderProps = {
    brandName: string;
    phone: string;
    phoneDisplay?: string;
};

export default function LandingPageHeader({ brandName, phone, phoneDisplay }: LandingPageHeaderProps) {
    return (
        <header className={styles.wrap}>
            <a className={styles.skip} href="#content">
                Skip to content
            </a>
            <Container>
                <div className={styles.bar}>
                    <a className={styles.brand} href="/" aria-label={`${brandName} home`}>
                        <img 
                            src="/images/363351001_121344347693353_7451035572293416588_n-removebg-preview.avif" 
                            alt={brandName}
                            className={styles.logo}
                            width="160"
                            height="80"
                            fetchPriority="high"
                        />
                    </a>

                    <div className={styles.tagline}>
                        <img 
                            src="/images/Screenshot_2026-03-02_220040-removebg-preview.webp" 
                            alt="We Care!"
                            className={styles.taglineImage}
                            width="426"
                            height="180"
                        />
                    </div>

                    <div className={styles.actions}>
                        <Button variant="primary" size="sm" href={`tel:${phone}`}>
                            {phoneDisplay || phone}
                        </Button>
                    </div>
                </div>
            </Container>
        </header>
    );
}
