// Core selectors
const navbar = document.getElementById('navbar');
const navbarSections = document.getElementById('navbar-sections');
const continueButton = document.getElementById('continue-button');
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeClock = document.getElementById('welcome-clock');
const menuScreen = document.getElementById('menu-screen');
const entradasScreen = document.getElementById('entradas-screen');
const pizzasScreen = document.getElementById('pizzas-screen');
const oliviaRestauranteScreen = document.getElementById('olivia-restaurante-screen');
const reservasScreen = document.getElementById('reservas-screen');
const ubicacionScreen = document.getElementById('ubicacion-screen');
const ubicacionMap = document.getElementById('ubicacion-map');
const reserveForm = document.getElementById('reserve-form');
const resName = document.getElementById('res-name');
const resDate = document.getElementById('res-date');
const resTime = document.getElementById('res-time');
const resPeople = document.getElementById('res-people');
const resNotes = document.getElementById('res-notes');

// Modal selectors
const modal = document.getElementById('modal');
const modalContent = document.querySelector('.modal-content');
const modalImageContainer = document.getElementById('modal-image-container');
const modalImage = document.getElementById('modal-image');
const modalDescription = document.getElementById('modal-description');
const closeModalButton = document.getElementById('close-modal');
const demoPlaceholder = document.getElementById('demo-placeholder');

// Navbar menu
const menuToggle = document.getElementById('menu-toggle');
const dropdownMenu = document.getElementById('dropdown-menu');
const subtitle = document.querySelector('.subtitle');
const shareButton = document.getElementById('share-button');
// Chat elements
const chatBubble = document.getElementById('chat-bubble');
const chatPanel = document.getElementById('chat-panel');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

// Utility: show only one screen
const allScreens = [welcomeScreen, menuScreen, entradasScreen, pizzasScreen, oliviaRestauranteScreen, reservasScreen, ubicacionScreen];

function addFadeIn(screen) {
    if (!screen) return;
    screen.classList.remove('fade-in');
    // force reflow to restart animation
    // eslint-disable-next-line no-unused-expressions
    void screen.offsetWidth;
    screen.classList.add('fade-in');
}

function enhanceListScreen(screen) {
    if (!screen) return;
    // Add staggered animation container class
    screen.classList.add('list-animate');
    // Ensure each item has a subtle description element from data-description
    screen.querySelectorAll('.list-item').forEach(item => {
        const descText = item.getAttribute('data-description');
        if (!descText) return;
        let descEl = item.querySelector('.item-desc');
        if (!descEl) {
            descEl = document.createElement('div');
            descEl.className = 'item-desc';
            item.appendChild(descEl);
        }
        descEl.textContent = descText;
    });
}

function clearListAnimations() {
    [entradasScreen, pizzasScreen].forEach(s => s && s.classList.remove('list-animate'));
}

function showScreen(screen) {
    allScreens.forEach(s => s && s.classList.add('hidden'));
    if (screen) {
        screen.classList.remove('hidden');
        addFadeIn(screen);
        clearListAnimations();
        if (screen === entradasScreen || screen === pizzasScreen) {
            enhanceListScreen(screen);
        }
    }
}

// Utility: navbar visibility depending on screen
function setNavbarVisible(visible) {
    navbar.classList.toggle('hidden', !visible);
    if (typeof updateNavOffset === 'function') updateNavOffset();
}

// Botón "ENTRADAS"
document.querySelector('.menu-button:nth-child(1)').addEventListener('click', () => {
    showScreen(entradasScreen);
});

// Dynamic navbar offset to avoid content underlap on any screen size
function updateNavOffset() {
    const navVisible = !navbar.classList.contains('hidden');
    const navHeight = navVisible ? Math.ceil(navbar.getBoundingClientRect().height) : 0;
    // add breathing room below navbar
    const offset = Math.max(80, navHeight + 40);
    document.documentElement.style.setProperty('--nav-offset', `${offset}px`);
}

window.addEventListener('resize', updateNavOffset);
document.addEventListener('DOMContentLoaded', updateNavOffset);

// Digital clock for welcome screen
function startWelcomeClock() {
    if (!welcomeClock) return;
    function pad(n) { return n.toString().padStart(2, '0'); }
    function tick() {
        const now = new Date();
        const h = pad(now.getHours());
        const m = pad(now.getMinutes());
        const s = pad(now.getSeconds());
        welcomeClock.textContent = `${h}:${m}:${s}`;
    }
    tick();
    setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', startWelcomeClock);

// Initialize Google Maps embed using the provided Maps link without requiring an API key
function initMapEmbed() {
    if (!ubicacionMap) return;
    // Use a direct Google Maps embed with a plain text query (more reliable than short links)
    const placeQuery = 'Galilea Plaza, Palmira, Valle del Cauca, Colombia';
    const q = encodeURIComponent(placeQuery);
    const embedUrl = `https://www.google.com/maps?q=${q}&z=15&output=embed`;
    ubicacionMap.src = embedUrl;
}

document.addEventListener('DOMContentLoaded', initMapEmbed);

// WhatsApp reservations DEMO (uses provided phone number)
function initReserveForm() {
    if (!reserveForm) return;
    reserveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = '573166262626'; // +57 Colombia, user-provided number
        const name = (resName?.value || '').trim();
        const date = resDate?.value || '';
        const time = resTime?.value || '';
        const people = resPeople?.value || '';
        const notes = (resNotes?.value || '').trim();

        // Format date as DD/MM/YYYY if available
        let dateStr = date;
        if (date) {
            const d = new Date(date + 'T00:00:00');
            const dd = String(d.getDate()).padStart(2, '0');
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const yyyy = d.getFullYear();
            if (!isNaN(d)) dateStr = `${dd}/${mm}/${yyyy}`;
        }

        const params = [
            `Hola, me gustaría hacer una reserva`,
            name ? `Nombre: ${name}` : null,
            dateStr ? `Fecha: ${dateStr}` : null,
            time ? `Hora: ${time}` : null,
            people ? `Personas: ${people}` : null,
            notes ? `Notas: ${notes}` : null,
        ].filter(Boolean);

        const text = encodeURIComponent(params.join('\n'));
        const url = `https://wa.me/${phone}?text=${text}`;
        window.open(url, '_blank');
    });
}

document.addEventListener('DOMContentLoaded', initReserveForm);

// Botón "PIZZAS"
document.querySelector('.menu-button:nth-child(2)').addEventListener('click', () => {
    showScreen(pizzasScreen);
});

// Botón "OLIVIA RESTAURANTE"
document.querySelector('.menu-button:nth-child(5)').addEventListener('click', () => {
    showScreen(oliviaRestauranteScreen);
});

// Share current page (Web Share API fallback to copy link)
function initShare() {
    if (!shareButton) return;
    shareButton.addEventListener('click', async () => {
        const shareData = {
            title: document.title || 'OLIVIA',
            text: 'Consulta el menú de OLIVIA',
            url: window.location.href
        };
        if (navigator.share) {
            try { await navigator.share(shareData); } catch (e) { /* user cancelled */ }
        } else {
            try {
                await navigator.clipboard.writeText(shareData.url);
                shareButton.textContent = '✓';
                setTimeout(() => (shareButton.textContent = '↗'), 1200);
            } catch (_) {
                alert('Link copiado: ' + shareData.url);
            }
        }
    });
}

// Chat assistant minimal logic
function appendChat(text, me = false) {
    if (!chatMessages) return;
    const div = document.createElement('div');
    div.className = 'chat-msg' + (me ? ' me' : '');
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function aiRespond(q) {
    const t = q.toLowerCase();
    // Basic intents
    if (t.includes('reserva')) {
        return 'Para reservas, puedes usar la sección RESERVAS. Completa el formulario y se abrirá WhatsApp con el mensaje. También puedes escribirnos directamente a WhatsApp.';
    }
    if (t.includes('ubicación') || t.includes('ubicacion') || t.includes('dónde') || t.includes('donde')) {
        return 'Estamos en Galilea Plaza, Palmira, Valle del Cauca. En la sección UBICACIÓN verás un mapa y un enlace directo a Google Maps.';
    }
    if (t.includes('horario') || t.includes('abren') || t.includes('cierran')) {
        return 'Horario demo: Lun–Dom 12:00–23:00. Si deseas un horario específico para el evento, indícanos y lo ajustamos en la propuesta.';
    }
    if (t.includes('menú') || t.includes('menu') || t.includes('carta')) {
        return 'Explora las secciones ENTRADAS y PIZZAS (y futuras categorías). Toca un plato para ver foto/descripcion y precio.';
    }
    if (t.includes('contacto') || t.includes('whatsapp')) {
        return 'Puedes contactarnos por WhatsApp desde RESERVAS. El botón preparará un mensaje con tus datos.';
    }
    return 'Puedo ayudarte con reservas, ubicación, horarios o detalles del menú. ¿Qué te gustaría saber?';
}

function initChat() {
    if (!chatBubble || !chatPanel || !chatForm) return;
    let dragging = false;
    let offsetX = 0, offsetY = 0;

    function togglePanel(open) {
        if (open === undefined) open = chatPanel.classList.contains('hidden');
        chatPanel.classList.toggle('hidden', !open);
        if (open && chatMessages && !chatMessages.dataset.welcome) {
            appendChat('Hola, soy tu asistente. Pregúntame sobre reservas, ubicación u horarios.');
            chatMessages.dataset.welcome = '1';
        }
    }

    chatBubble.addEventListener('click', () => togglePanel());
    chatClose.addEventListener('click', () => togglePanel(false));

    // Drag bubble
    function onDown(e) {
        dragging = true;
        const rect = chatBubble.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        offsetX = cx - rect.left;
        offsetY = cy - rect.top;
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onUp);
    }
    function onMove(e) {
        if (!dragging) return;
        e.preventDefault();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        const x = Math.min(window.innerWidth - chatBubble.offsetWidth - 8, Math.max(8, cx - offsetX));
        const y = Math.min(window.innerHeight - chatBubble.offsetHeight - 8, Math.max(8, cy - offsetY));
        chatBubble.style.right = 'auto';
        chatBubble.style.left = x + 'px';
        chatBubble.style.top = y + 'px';
        chatBubble.style.bottom = 'auto';
    }
    function onUp() {
        dragging = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', onUp);
    }
    chatBubble.addEventListener('mousedown', onDown);
    chatBubble.addEventListener('touchstart', onDown, { passive: true });

    // Chat submit
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = (chatInput.value || '').trim();
        if (!q) return;
        appendChat(q, true);
        chatInput.value = '';
        const a = aiRespond(q);
        setTimeout(() => appendChat(a, false), 200);
    });
}

document.addEventListener('DOMContentLoaded', initShare);
document.addEventListener('DOMContentLoaded', initChat);

// Abrir modal al hacer clic en un elemento de la lista
document.querySelectorAll('.list-item').forEach(item => {
    item.addEventListener('click', () => {
        const description = item.getAttribute('data-description');
        const image = item.getAttribute('data-image');
        if (image) {
            modalImage.src = image;
            modalImage.alt = 'Imagen del producto';
            modalImageContainer.classList.remove('hidden');
            demoPlaceholder.classList.add('hidden');
        } else {
            modalImage.src = '';
            modalImageContainer.classList.add('hidden');
            demoPlaceholder.classList.remove('hidden');
        }
        modalDescription.textContent = description;
        modal.classList.remove('hidden');
        document.body.classList.add('no-scroll');
        closeModalButton.focus();
    });
});

// Cerrar modal
closeModalButton.addEventListener('click', () => {
    modal.classList.add('hidden');
    document.body.classList.remove('no-scroll');
});

// Cerrar modal al hacer clic fuera del contenido
modal.addEventListener('click', (e) => {
    if (!modalContent.contains(e.target)) {
        modal.classList.add('hidden');
        modalImageContainer.classList.remove('zoomed');
        document.body.classList.remove('no-scroll');
    }
});

// Cerrar modal con tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        document.body.classList.remove('no-scroll');
    }
});

// Unificar: pasar de la pantalla inicial al menú y mostrar navbar
const goToMenu = () => {
    showScreen(menuScreen);
    setNavbarVisible(true);
};
subtitle.addEventListener('click', goToMenu);
continueButton.addEventListener('click', goToMenu);

menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = dropdownMenu.classList.contains('hidden');
    dropdownMenu.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(willOpen));
});

// Oculta el menú desplegable al hacer clic fuera de él
document.addEventListener('click', (e) => {
    if (!dropdownMenu.classList.contains('hidden') && !dropdownMenu.contains(e.target) && e.target !== menuToggle) {
        dropdownMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
});

// Navegación por acciones del dropdown y de las secciones bajo la navbar
function handleNavAction(action) {
    switch (action) {
        case 'inicio':
            showScreen(welcomeScreen);
            setNavbarVisible(false);
            break;
        case 'reservas':
            showScreen(reservasScreen);
            setNavbarVisible(true);
            break;
        case 'ubicacion':
            showScreen(ubicacionScreen);
            setNavbarVisible(true);
            break;
        case 'informacion':
            showScreen(oliviaRestauranteScreen);
            setNavbarVisible(true);
            break;
        default:
            break;
    }
    dropdownMenu.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
}

// Delegación para dropdown y navbar-sections
const navElements = [dropdownMenu, navbarSections].filter(Boolean);
navElements.forEach(navElement => {
    navElement.addEventListener('click', (e) => {
        const item = e.target.closest('[data-action]');
        if (item) {
            const action = item.getAttribute('data-action');
            handleNavAction(action);
        }
    });
});