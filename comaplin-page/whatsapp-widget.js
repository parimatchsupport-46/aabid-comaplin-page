import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = window.FIREBASE_CONFIG || {};

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    const db = getFirestore(app);

    const waBtn = document.createElement('a');
    waBtn.id = 'whatsappFloatBtn';
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.title = 'Chat on WhatsApp';
    waBtn.style.cssText = [
        'display: none',
        'position: fixed',
        'bottom: 20px',
        'right: 20px',
        'z-index: 9999',
        'background-color: #25D366',
        'color: #ffffff',
        'padding: 12px 18px',
        'align-items: center',
        'gap: 10px',
        'text-decoration: none',
        'font-weight: 600',
        'font-size: 14px',
        'box-shadow: 0 4px 14px rgba(0,0,0,0.2)',
        'transition: transform 0.2s ease'
    ].join(';');

    waBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" style="width:24px;height:24px;fill:currentColor;flex-shrink:0;">
            <path d="M16.002 3C8.832 3 3 8.832 3 16.002c0 2.293.602 4.53 1.744 6.5L3 29l6.678-1.716a12.94 12.94 0 006.324 1.646h.005C23.176 28.93 29 23.098 29 15.928 29 8.832 23.172 3 16.002 3zm0 23.68h-.004a10.74 10.74 0 01-5.48-1.5l-.393-.233-3.963 1.018 1.058-3.86-.256-.407a10.73 10.73 0 01-1.646-5.696c0-5.932 4.828-10.76 10.764-10.76 2.875 0 5.576 1.12 7.608 3.153a10.69 10.69 0 013.15 7.61c0 5.933-4.828 10.675-10.838 10.675zm5.898-8.048c-.323-.162-1.912-.944-2.208-1.052-.296-.108-.512-.162-.727.162-.215.323-.834 1.052-1.023 1.268-.188.215-.377.242-.7.08-.323-.162-1.364-.503-2.598-1.603-.96-.856-1.608-1.913-1.797-2.236-.188-.323-.02-.498.142-.66.145-.145.323-.377.485-.566.162-.188.215-.323.323-.538.108-.215.054-.404-.027-.566-.08-.162-.727-1.752-.996-2.4-.262-.63-.53-.544-.727-.554l-.62-.01c-.215 0-.566.08-.862.404-.296.323-1.13 1.105-1.13 2.695s1.158 3.126 1.32 3.342c.161.215 2.278 3.48 5.52 4.88.771.333 1.373.532 1.842.68.774.246 1.478.211 2.035.128.62-.093 1.912-.781 2.181-1.536.27-.754.27-1.4.189-1.536-.081-.135-.296-.215-.62-.377z"/>
        </svg>
        <span>WhatsApp</span>
    `;
    document.body.appendChild(waBtn);

    onSnapshot(doc(db, 'settings', 'whatsapp'), (docSnap) => {
        if (docSnap.exists()) {
            const rawNumber = String(docSnap.data().number || '').replace(/\D/g, '');
            if (rawNumber) {
                const formatted = rawNumber.length === 10 ? `91${rawNumber}` : rawNumber;
                waBtn.href = `https://wa.me/${formatted}`;
                waBtn.style.display = 'flex';
                return;
            }
        }
        waBtn.style.display = 'none';
    }, (err) => {
        console.error('WhatsApp widget Firestore error:', err);
    });
}
