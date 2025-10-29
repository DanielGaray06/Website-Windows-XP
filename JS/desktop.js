// ========================
// ABRIR Y CERRAR VENTANAS
// ========================
const buttons = document.querySelectorAll('.icon-btn');
const windows = document.querySelectorAll('.window');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.window;
        const windowEl = document.getElementById(`window-${target.toLowerCase()}`);
        if (windowEl) {
            windowEl.classList.toggle('hidden');
            windowEl.style.zIndex = getMaxZIndex() + 1; // al frente
        }
    });
});

windows.forEach((win) => {
    const closeBtn = win.querySelector('.close');
    closeBtn.addEventListener('click', () => win.classList.add('hidden'));
});

// ========================
// FUNCIÓN PARA TRAER AL FRENTE
// ========================
function getMaxZIndex() {
    return Math.max(
        ...Array.from(document.querySelectorAll('.window')).map((el) =>
        parseInt(window.getComputedStyle(el).zIndex) || 0
        )
    );
}

// ========================
// FUNCIÓN PARA ARRASTRAR VENTANAS
// ========================
windows.forEach((win) => {
    const header = win.querySelector('.window-header');
    let offsetX, offsetY;
    let isDragging = false;

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        win.style.zIndex = getMaxZIndex() + 1;
        header.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        win.style.left = `${e.clientX - offsetX}px`;
        win.style.top = `${e.clientY - offsetY}px`;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        header.style.cursor = 'grab';
    });
});

document.getElementById("downloadCV").addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = "assets/Cv-Daniel-Garay.pdf";
    link.download = "Cv-Daniel-Garay.pdf";
    link.click();
});
