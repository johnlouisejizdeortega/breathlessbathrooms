import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import styles from './FormModal.module.css';

const GHL_FORM_SRC = 'https://api.leadconnectorhq.com/widget/form/AVEw95R5mKrOHNlfUnzf';

export default function FormModal() {
    const [open, setOpen] = useState(false);
    const [src, setSrc] = useState('about:blank');

    const openModal = useCallback(() => {
        setSrc(GHL_FORM_SRC);
        setOpen(true);
    }, []);

    const closeModal = useCallback(() => setOpen(false), []);

    useEffect(() => {
        window.addEventListener('openFormModal', openModal);
        return () => window.removeEventListener('openFormModal', openModal);
    }, [openModal]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, closeModal]);

    if (!open) return null;

    return (
        <div
            className={styles.overlay}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label="Get a Free Quote"
        >
            <div className={styles.box} onClick={e => e.stopPropagation()}>
                <button className={styles.close} onClick={closeModal} aria-label="Close">
                    <X size={22} />
                </button>
                <iframe
                    src={src}
                    className={styles.iframe}
                    style={{ border: 'none' }}
                    id="inline-AVEw95R5mKrOHNlfUnzf"
                    data-layout="{'id':'INLINE'}"
                    data-trigger-type="alwaysShow"
                    data-trigger-value=""
                    data-activation-type="alwaysActivated"
                    data-activation-value=""
                    data-deactivation-type="neverDeactivate"
                    data-deactivation-value=""
                    data-form-name="Auld Form"
                    data-height="550"
                    data-layout-iframe-id="inline-AVEw95R5mKrOHNlfUnzf"
                    data-form-id="AVEw95R5mKrOHNlfUnzf"
                    title="Auld Form"
                />
            </div>
        </div>
    );
}
