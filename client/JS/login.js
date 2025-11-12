document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const loginSound = document.getElementById("loginSound");
    const desktopFrame = document.getElementById("desktopFrame");
    const loginWrapper = document.getElementById("login-wrapper");

    if (!loginBtn) {
        console.error("FATAL ERROR: No se encontró el botón de login.");
        return;
    }

    loginBtn.addEventListener("click", () => {
        console.log("SUCCESS: Botón de login presionado. Iniciando secuencia...");

        // Pequeña animación de clic
        loginBtn.style.transform = "scale(0.96)";
        setTimeout(() => loginBtn.style.transform = "scale(1)", 150);

        // Reproduce sonido
        if (loginSound) {
            loginSound.currentTime = 0;
            loginSound.play().catch(err => console.warn("Advertencia: no se pudo reproducir el sonido", err));
        }

        // Empieza a cargar el escritorio en segundo plano
        if (desktopFrame) {
            desktopFrame.src = "./desktop.html";
        }

        // Transición suave antes de mostrar el escritorio
        setTimeout(() => {
            if (loginWrapper) {
                loginWrapper.style.transition = "opacity 1s ease";
                loginWrapper.style.opacity = "0";
                setTimeout(() => {
                    loginWrapper.style.display = "none";
                    if (desktopFrame) {
                        desktopFrame.style.visibility = "visible";
                        desktopFrame.style.opacity = "0";
                        desktopFrame.style.transition = "opacity 1.2s ease";
                        requestAnimationFrame(() => {
                            desktopFrame.style.opacity = "1";
                        });
                    }
                }, 1000); // espera a que se desvanezca el login
            }
        }, 1800); // tiempo antes de mostrar el escritorio (ajusta a gusto)
    });
});