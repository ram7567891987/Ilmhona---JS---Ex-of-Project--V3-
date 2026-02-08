const openBtn = document.getElementById('openModalBtn');
const modal = document.getElementById('memberModal');
const overlay = document.getElementById('modalOverlay');
const cancelBtn = document.getElementById('cancelBtn');
const form = document.getElementById('memberForm');

function openModal() {
    modal.classList.remove('hidden');
    // focus first input
    const first = document.getElementById('firstName');
    if (first) first.focus();
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (form) form.reset();
}

if (openBtn) openBtn.addEventListener('click', openModal);
if (overlay) overlay.addEventListener('click', closeModal);
if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

// close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

// expose for other scripts
window.__memberModal = { open: openModal, close: closeModal };
