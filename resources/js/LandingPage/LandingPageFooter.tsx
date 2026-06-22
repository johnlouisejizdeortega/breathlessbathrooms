import Container from './ui/Container';
import styles from './LandingPageFooter.module.css';
import { Award, ClipboardCheck, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export type LandingPageFooterProps = {
    brandName: string;
    phone: string;
    phoneDisplay?: string;
    email: string;
    location: string;
};

export default function LandingPageFooter({ brandName, phone, phoneDisplay, email, location }: LandingPageFooterProps) {
    return (
        <footer className={styles.footer} aria-label="Footer">
            <Container>
                <div className={styles.top}>
                    <div className={styles.brandBlock}>
                        <img 
                            src="/images/363351001_121344347693353_7451035572293416588_n-removebg-preview.avif" 
                            alt={brandName}
                            className={styles.footerLogo}
                            width="160"
                            height="80"
                        />
                        <div className={styles.locationRow}>
                            <MapPin size={16} strokeWidth={2.5} aria-hidden="true" className={styles.icon} />
                            <span className={styles.muted}>{location}</span>
                        </div>
                    </div>

                    <div className={styles.contactBlock} aria-label="Contact">
                        <a href={`tel:${phone}`} className={styles.contactLink}>
                            <Phone size={16} strokeWidth={2.5} aria-hidden="true" className={styles.icon} />
                            <span>{phoneDisplay || phone}</span>
                        </a>
                        <a href={`mailto:${email}`} className={styles.contactLink}>
                            <Mail size={16} strokeWidth={2.5} aria-hidden="true" className={styles.icon} />
                            <span>{email}</span>
                        </a>
                    </div>

                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyLine}>© 2025 {brandName}. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
}
