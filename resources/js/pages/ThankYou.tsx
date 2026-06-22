import { useEffect, useId, useRef, useState } from 'react';
import { Head } from '@inertiajs/react';
import Button from '../LandingPage/ui/Button';
import Container from '../LandingPage/ui/Container';
import LandingPageHeader from '../LandingPage/LandingPageHeader';
import LandingPageFooter from '../LandingPage/LandingPageFooter';
import { getCsrfToken } from '../LandingPage/lib/csrf';
import styles from './ThankYou.module.css';

type ThankYouProps = {
    sessionId: string;
    phoneHint?: string;
    phone: string;
    // GHL redirect props — present when GHL form submits and redirects here
    email?: string;
    first_name?: string;
};

type ApiResponse = { success: boolean; message?: string };

async function postJson<T>(url: string, body: unknown): Promise<T> {
    const token = getCsrfToken();
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'X-CSRF-TOKEN': token } : {}),
            Accept: 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify(body),
    });

    const data = (await res.json().catch(() => ({}))) as T;
    if (!res.ok) {
        throw { status: res.status, data };
    }
    return data;
}

export default function ThankYou({ sessionId, phoneHint, phone, email = '', first_name = '' }: ThankYouProps) {
    // GHL mode: form submitted via GHL embedded form which redirects here with contact data
    const isGhlMode = !!email || !!first_name;

    // ── All hooks must be declared unconditionally (Rules of Hooks) ──

    const inputId = useId();
    const firstFocusRef = useRef<HTMLInputElement | null>(null);

    const [code, setCode] = useState('');
    const [secondsLeft, setSecondsLeft] = useState(5 * 60);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'loading' | 'verified'>('idle');

    // Ref mirrors status so the beforeunload handler always reads the LATEST value.
    const statusRef = useRef(status);
    useEffect(() => { statusRef.current = status; }, [status]);

    // GHL mode: Fire Enhanced Conversions user_data on mount, then strip PII from the URL bar
    useEffect(() => {
        if (!isGhlMode) return;

        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({
            event: 'ghl_form_submitted',
            user_data: {
                ...(email      && { email_address: email }),
                ...(phone      && { phone_number: phone }),
                ...(first_name && { address: { first_name } }),
            },
        });

        // Strip PII from the URL bar before any subsequent analytics page view fires
        history.replaceState({}, '', '/thank-you');

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // OTP mode: focus first input on mount
    useEffect(() => {
        if (isGhlMode) return;
        const t = window.setTimeout(() => firstFocusRef.current?.focus(), 50);
        return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // OTP mode: countdown timer
    useEffect(() => {
        if (isGhlMode) return;
        const timer = window.setInterval(() => {
            setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
        }, 1000);
        return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // OTP mode: redirect to landing page after successful verification
    useEffect(() => {
        if (isGhlMode || status !== 'verified') return;
        const redirectTimer = window.setTimeout(() => {
            window.location.href = '/';
        }, 3000);
        return () => window.clearTimeout(redirectTimer);
    }, [isGhlMode, status]);

    // OTP mode: fire abandonment webhook when user closes/refreshes the tab.
    // sendBeacon survives tab teardown; regular fetch does not.
    useEffect(() => {
        if (isGhlMode) return;

        const handleBeforeUnload = () => {
            // Don't fire if user already verified
            if (statusRef.current === 'verified') return;

            const token = getCsrfToken();
            const payload = JSON.stringify({ session_id: sessionId });

            if (navigator.sendBeacon) {
                const blob = new Blob([payload], { type: 'application/json' });
                // Pass CSRF token as query param — sendBeacon can't set headers
                navigator.sendBeacon(
                    `/api/lead/close-verification${token ? `?_token=${encodeURIComponent(token)}` : ''}`,
                    blob
                );
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sessionId]);

    // ── GHL mode UI — simple thank-you card, no OTP flow ──
    if (isGhlMode) {
        return (
            <>
                <Head title="Thank You">
                    <meta name="robots" content="noindex,nofollow" />
                </Head>
                <div className={styles.pageWrapper}>
                    <LandingPageHeader brandName="AULD" phone="07577732295" phoneDisplay="07577 732295" />
                    <main className={styles.page}>
                        <Container>
                            <div className={styles.content}>
                                <div className={styles.header}>
                                    <h1 className={styles.title}>Thank You{first_name ? `, ${first_name}` : ''}!</h1>
                                    <p className={styles.subtitle}>
                                        We've received your enquiry and will be in touch within 24 hours.
                                    </p>
                                </div>
                                <div className={styles.nextSteps}>
                                    <h3 className={styles.nextStepsTitle}>What Happens Next?</h3>
                                    <ul className={styles.stepsList}>
                                        <li className={styles.step}><strong>1. We'll call you</strong> – One of our Gas Safe certified engineers will contact you to discuss your requirements.</li>
                                        <li className={styles.step}><strong>2. Free survey</strong> – We'll arrange a convenient time to visit your property and assess your heating needs.</li>
                                        <li className={styles.step}><strong>3. Fixed price quote</strong> – You'll receive a transparent, no-obligation quote with everything included.</li>
                                        <li className={styles.step}><strong>4. Professional installation</strong> – If you're happy to proceed, we'll schedule your installation at a time that suits you.</li>
                                    </ul>
                                </div>
                                <div className={styles.contact}>
                                    <p className={styles.contactText}>
                                        Need to speak with us immediately?{' '}
                                        <a href="tel:07577732295" className={styles.contactLink}>Call 07577 732295</a>
                                    </p>
                                </div>
                                <div className={styles.backRow}>
                                    <Button variant="secondary" href="/">← Back to Home</Button>
                                </div>
                            </div>
                        </Container>
                    </main>
                    <LandingPageFooter brandName="AULD" phone="07577732295" phoneDisplay="07577 732295" email="auldheating.plumbing@gmail.com" location="Serving Stockton & Surrounding Areas" />
                </div>
            </>
        );
    }

    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const ss = String(secondsLeft % 60).padStart(2, '0');
    const expired = secondsLeft === 0;

    const verify = async () => {
        if (expired || status === 'loading') return;
        setError(null);
        setStatus('loading');
        try {
            const res = await postJson<ApiResponse>('/api/lead/verify-code', { session_id: sessionId, code });
            if (!res.success) {
                setError(res.message ?? 'Verification failed');
                setStatus('idle');
                return;
            }
            setStatus('verified');
        } catch (e: any) {
            const message = e?.data?.message ?? 'Verification failed';
            setError(message);
            setStatus('idle');
        }
    };

    const resend = async () => {
        if (expired || status === 'loading') return;
        setError(null);
        setStatus('loading');
        try {
            const res = await postJson<ApiResponse>('/api/lead/resend-code', { session_id: sessionId });
            if (!res.success) {
                setError(res.message ?? 'Could not resend code');
            }
        } catch (e: any) {
            setError(e?.data?.message ?? 'Could not resend code');
        } finally {
            setStatus('idle');
        }
    };

    const handleClose = async () => {
        // Guard: don't fire abandonment webhook if user already verified
        if (status !== 'verified') {
            try {
                // Fire via regular fetch (reliable for button clicks, unlike sendBeacon)
                // Backend deduplicates via Cache::forget so this can't double-fire with beforeunload
                await postJson<ApiResponse>('/api/lead/close-verification', { session_id: sessionId });
            } catch {
                // Silent fail — still navigate home
            }
        }
        window.location.href = '/';
    };

    return (
        <>
            <Head title="Thank You" />
            <div className={styles.pageWrapper}>
                <LandingPageHeader brandName="AULD" phone="07577732295" phoneDisplay="07577 732295" />
                <main className={styles.page}>
                <Container>
                    <div className={styles.content}>
                        {/* Close Button */}
                        <button 
                            className={styles.closeButton}
                            onClick={handleClose}
                            aria-label="Close and return to homepage"
                        >
                            ✕
                        </button>

                        {/* Thank You Header */}
                        <div className={styles.header}>
                            <h1 className={styles.title}>Thank You!</h1>
                            <p className={styles.subtitle}>
                                We've received your quote request. One more step to confirm your phone number and we'll be in touch shortly.
                            </p>
                        </div>

                        {/* Verification Section */}
                        <div className={styles.verificationCard}>
                            <div className={styles.verificationHeader}>
                                <h2 className={styles.verificationTitle}>Verify Your Phone</h2>
                                <p className={styles.verificationSubtitle}>
                                    Enter the 4-digit code we sent{phoneHint ? ` to ${phoneHint}` : ''}. Expires in {mm}:{ss}.
                                </p>
                            </div>

                            <div className={styles.verificationBody}>
                                <div className={styles.field}>
                                    <label className={styles.label} htmlFor={inputId}>
                                        Verification Code
                                    </label>
                                    <input
                                        ref={firstFocusRef}
                                        id={inputId}
                                        className={styles.input}
                                        inputMode="numeric"
                                        autoComplete="one-time-code"
                                        pattern="[0-9]{4}"
                                        maxLength={4}
                                        value={code}
                                        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                        aria-invalid={error ? 'true' : 'false'}
                                        disabled={expired || status === 'verified'}
                                    />
                                    <p className={styles.note}>If you don't see it, check spam or wait a moment and resend.</p>
                                </div>

                                {expired && <p className={styles.error}>This code expired. Please submit the form again.</p>}
                                {error && <p className={styles.error}>{error}</p>}
                                {status === 'verified' && (
                                    <div className={styles.successBox}>
                                        <p className={styles.success}>Verified! You're all set.</p>
                                        <p className={styles.successMessage}>
                                            We'll contact you shortly to discuss your boiler installation quote. Redirecting you back to the homepage...
                                        </p>
                                    </div>
                                )}

                                <div className={styles.actions}>
                                    <Button
                                        variant="primary"
                                        onClick={verify}
                                        disabled={expired || status === 'loading' || status === 'verified' || code.length !== 4}
                                    >
                                        {status === 'loading' ? 'Verifying…' : status === 'verified' ? 'Verified' : 'Verify'}
                                    </Button>
                                    <Button variant="secondary" onClick={resend} disabled={expired || status === 'loading' || status === 'verified'}>
                                        Resend Code
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* What Happens Next */}
                        <div className={styles.nextSteps}>
                            <h3 className={styles.nextStepsTitle}>What Happens Next?</h3>
                            <ul className={styles.stepsList}>
                                <li className={styles.step}>
                                    <strong>1. We'll call you</strong> – One of our Gas Safe certified engineers will contact you to discuss your requirements.
                                </li>
                                <li className={styles.step}>
                                    <strong>2. Free survey</strong> – We'll arrange a convenient time to visit your property and assess your heating needs.
                                </li>
                                <li className={styles.step}>
                                    <strong>3. Fixed price quote</strong> – You'll receive a transparent, no-obligation quote with everything included.
                                </li>
                                <li className={styles.step}>
                                    <strong>4. Professional installation</strong> – If you're happy to proceed, we'll schedule your installation at a time that suits you.
                                </li>
                            </ul>
                        </div>

                        {/* Contact Information */}
                        <div className={styles.contact}>
                            <p className={styles.contactText}>
                                Need to speak with us immediately?{' '}
                                <a href="tel:07577732295" className={styles.contactLink}>
                                    Call 07577 732295
                                </a>
                            </p>
                        </div>

                        <div className={styles.backRow}>
                            <Button variant="secondary" href="/">← Back to Home</Button>
                        </div>
                    </div>
                </Container>
                </main>
                <LandingPageFooter brandName="AULD" phone="07577732295" phoneDisplay="07577 732295" email="auldheating.plumbing@gmail.com" location="Serving Stockton & Surrounding Areas" />
            </div>
        </>
    );
}
