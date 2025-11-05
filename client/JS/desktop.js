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
            windowEl.style.zIndex = getMaxZIndex() + 1; // Traer al frente
        }
    });
});

windows.forEach((win) => {
    const closeBtn = win.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => win.classList.add('hidden'));
    }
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
    if (!header) return;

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

// ========================
// DESCARGAR CV
// ========================
const downloadBtn = document.getElementById("downloadCV");
if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = "assets/Cv-Daniel-Garay.pdf";
        link.download = "Cv-Daniel-Garay.pdf";
        link.click();
    });
}

// ========================
// ENVIAR CORREO
// ========================
const sendMailBtn = document.getElementById("sendMailBtn");
if (sendMailBtn) {
    sendMailBtn.addEventListener("click", () => {
        window.location.href = "mailto:daniel.garay.dev@gmail.com";
    });
}

// ========================
// PROYECTOS DINÁMICOS
// ========================
const projectData = {
    flask: {
        title: "📇 Contact List App",
        description:
            " A contact management system built with Python (Flask) as backend, providing RESTful APIs for CRUD operations. Uses Twing templates for frontend rendering and a SQL database for persistent storage. Includes unit tests to ensure code reliability.",
        tech: ["./assets/icons(2)/logoPYTHON.png", "./assets/icons(2)/Flask.png", "./assets/icons(2)/database.png"],
        links: [
            { label: "GitHub", url: "https://github.com/DanielGaray06/Contact-List" }
        ]
    },
    portfolio: {
        title: "💻 Portfolio Website",
        description:
            "My personal portfolio built using HTML, CSS, and JavaScript, enhanced with Node.js to handle backend email functionality through APIs. Designed as a desktop-style web experience to showcase my projects interactively.",
        tech: ["./assets/icons(2)/logoJS.png", "./assets/icons(2)/nodeJS.png", "./assets/icons(2)/CSS.png", "./assets/icons(2)/HTML.png"],
        links: [
            { label: "GitHub", url: "https://github.com/DanielGaray06/Website-Windows-XP" },
            { label: "Live Demo", url: "#" }
        ]
    },
    medicine: {
        title: "💊 Medication Reminder App(In development)",
        description:
            " A full-stack project under development using React and Node.js Implements JWT authentication, unit testing, and integrates AWS services for scalability and deployment.This project focuses on secure authentication and advanced backend logic.",
        tech: ["./assets/icons(2)/logoJS.png", "./assets/icons(2)/nodeJS.png", "./assets/icons(2)/REACT.png", "./assets/icons(2)/database.png"],
        links: [
            { label: "GitHub", url: "https://github.com/DanielGaray/medicine-tracker" }
        ]
    }
};

// ========================
// MOSTRAR DETALLES DE PROYECTO
// ========================
const projectIcons = document.querySelectorAll(".project-icon");
const detailWindow = document.getElementById("project-detail");
const closeDetail = document.getElementById("close-detail");

if (projectIcons && detailWindow) {
    projectIcons.forEach((icon) => {
        icon.addEventListener("click", () => {
            const id = icon.dataset.project;
            const project = projectData[id];
            if (!project) return;

            // Llenar contenido dinámico
            document.getElementById("project-title").textContent = project.title;
            document.getElementById("project-description").textContent = project.description;

            const techContainer = document.getElementById("project-tech");
            techContainer.innerHTML = "";
            project.tech.forEach((src) => {
                const img = document.createElement("img");
                img.src = src;
                img.alt = "tech icon";
                techContainer.appendChild(img);
            });

            const linksContainer = document.getElementById("project-links");
            linksContainer.innerHTML = "";
            project.links.forEach((link) => {
                const a = document.createElement("a");
                a.href = link.url;
                a.textContent = `🔗 ${link.label}`;
                a.target = "_blank";
                linksContainer.appendChild(a);
            });

            // Mostrar ventana de detalle
            detailWindow.classList.remove("hidden");
            detailWindow.style.zIndex = getMaxZIndex() + 1;
        });
    });

    // Cerrar detalle
    if (closeDetail) {
        closeDetail.addEventListener("click", () => detailWindow.classList.add("hidden"));
    }
}

/* TASKBAR INTEGRATION (robusta)*/

(function () {
    // Encuentra la taskbar existente (.taskbar) o crea una
    const taskbarEl = document.querySelector('.taskbar');
    if (!taskbarEl) return console.warn('No se encontró .taskbar en el DOM');

    // Contenedor interno para botones de ventanas (creamos si no existe)
    let container = taskbarEl.querySelector('.taskbar-windows');
    if (!container) {
        container = document.createElement('div');
        container.className = 'taskbar-windows';
        // Insertarlo después del start button si existe, sino al final
        const startBtn = taskbarEl.querySelector('.start-btn') || taskbarEl.querySelector('#start-btn');
        if (startBtn && startBtn.parentNode) startBtn.parentNode.insertBefore(container, startBtn.nextSibling);
        else taskbarEl.appendChild(container);
    }

    // Helper: obtener id de ventana esperado por tu código (ej: window-contact)
    function windowIdFromData(nameOrId) {
        // si ya viene con 'window-' lo dejamos
        if (nameOrId.startsWith('window-')) return nameOrId;
        return `window-${nameOrId.toLowerCase()}`;
    }

    // Crear botón en taskbar
    function addToTaskbar(windowEl) {
        if (!windowEl || !windowEl.id) return;
        const id = windowEl.id;

        if (container.querySelector(`.task-btn[data-window="${id}"]`)) return; // no duplicar

        const btn = document.createElement('button');
        btn.className = 'task-btn';
        btn.dataset.window = id;

        // intentar obtener un icono asociado: buscar .icon-btn[data-window="nombre"] img
        const dataName = id.replace('window-', '');
        const iconSource = document.querySelector(`.icon-btn[data-window="${dataName}"] img`)?.getAttribute('src');
        if (iconSource) {
        const img = document.createElement('img');
        img.src = iconSource;
        img.alt = dataName;
        img.style.width = '18px';
        img.style.height = '18px';
        img.style.objectFit = 'contain';
        img.style.marginRight = '8px';
        btn.appendChild(img);
        }

        // label: preferimos el título dentro de la ventana
        const titleEl = windowEl.querySelector('.window-title') || windowEl.querySelector('.window-header .window-title');
        const label = (titleEl?.textContent || dataName).trim();
        const span = document.createElement('span');
        span.textContent = label;
        btn.appendChild(span);

        // click: minimizar / restaurar
        btn.addEventListener('click', () => {
        const win = document.getElementById(id);
        if (!win) return;

        if (win.classList.contains('hidden')) {
            // restaurar
            win.classList.remove('hidden');
            win.style.zIndex = getMaxZIndex() + 1;
        } else {
            // minimizar
            win.classList.add('hidden');
        }
        });

        container.appendChild(btn);
    }

    // Remover botón del taskbar
    function removeFromTaskbar(windowEl) {
        if (!windowEl || !windowEl.id) return;
        const id = windowEl.id;
        const btn = container.querySelector(`.task-btn[data-window="${id}"]`);
        if (btn) btn.remove();
    }

    // Observa los click en icon-btn (atajos del escritorio). Usamos setTimeout(0) para que
    // el listener corra después del handler original que hace toggle('hidden').
    document.querySelectorAll('.icon-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
        const target = btn.dataset.window;
        const id = windowIdFromData(target);
        // Dejar que el event original (que ya togglea la ventana) termine:
        setTimeout(() => {
            const win = document.getElementById(id);
            if (!win) return;
            if (!win.classList.contains('hidden')) {
            addToTaskbar(win);
            // traemos al frente por si es apertura
            win.style.zIndex = getMaxZIndex() + 1;
            } else {
            // si quedó oculto después del toggle (por ejemplo toggle off), eliminamos boton
            removeFromTaskbar(win);
            }
        }, 10); // 10ms es suficiente para que tu handler ejecute
        });
    });

    // Si cierran la ventana con la X, eliminar el botón del taskbar
    document.querySelectorAll('.window').forEach((win) => {
        const closeBtn = win.querySelector('.close');
        if (!closeBtn) return;
        closeBtn.addEventListener('click', () => {
        // pequeña espera para que el handler de cierre (si existe) corra primero
        setTimeout(() => removeFromTaskbar(win), 10);
        });
    });

    // Si hay ventanas que al cargar ya están visibles, sincronizarlas
    document.querySelectorAll('.window').forEach((win) => {
        if (!win.classList.contains('hidden')) addToTaskbar(win);
    });

    // Estilo mínimo (si tu CSS no tiene estas clases)
    // Nota: si ya tienes .taskbar-windows y .task-btn en tu CSS puedes borrar este bloque.
    const styleId = 'taskbar-dynamic-styles';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
        .taskbar-windows { display:flex; gap:6px; align-items:center; margin-left:8px; overflow-x:auto; }
        .task-btn { display:inline-flex; align-items:center; gap:6px; padding:4px 8px; border-radius:6px; border:1px solid rgba(0,0,0,0.15); background:rgba(255,255,255,0.06); color:#fff; cursor:pointer; font-size:0.85rem; }
        .task-btn img { display:inline-block; vertical-align:middle; }
        .task-btn span { display:inline-block; white-space:nowrap; text-overflow:ellipsis; overflow:hidden; max-width:8rem; }
        `;
        document.head.appendChild(style);
    }

})();