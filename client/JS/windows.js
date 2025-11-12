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
console.log("¡JS Cargado!");

document.getElementById("contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("📩 Enviando mensaje...");

    const name = e.target.name.value;
    const email = e.target.email.value;
    const subject = e.target.subject.value;
    const message = e.target.message.value;

    try {
        console.log("📩 Enviando mensaje...");
        const response = await fetch("http://localhost:3000/send-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, subject, message }),
        });

        if (response.ok) {
            alert("✅ ¡Mensaje enviado con éxito!");
            e.target.reset();
        } else {
            alert("⚠️ Error al enviar el mensaje. Intenta de nuevo.");
            console.error(await response.text());
        }
    } catch (error) {
        console.error("Error al enviar:", error);
        alert("❌ Error de conexión con el servidor.");
    }
});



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
