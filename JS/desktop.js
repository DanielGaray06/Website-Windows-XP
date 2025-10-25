document.querySelectorAll(".icon").forEach(icon => {
    icon.addEventListener("click", () => {
    const winType = icon.dataset.window;
    openWindow(winType);
    });
});

function openWindow(type) {
    const windowEl = document.createElement("div");
    windowEl.classList.add("window");
    windowEl.innerHTML = `
    <div class="window-header">
        <span>${type.toUpperCase()}</span>
        <button class="close">X</button>
    </div>
    <div class="window-body">Cargando ${type}...</div>
    `;
    document.body.appendChild(windowEl);
}