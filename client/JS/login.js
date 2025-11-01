document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const loginSound = document.getElementById("loginSound");

  loginBtn.addEventListener("click", () => {
    // Pequeña animación
    loginBtn.style.transform = "scale(0.96)";

    // 🔊 Espera un poquito antes de reproducir (simula "cargando escritorio")
    setTimeout(() => {
      loginSound.currentTime = 0;
      loginSound.play().catch(() => {});

      // 🔁 Un poco después, redirige
      setTimeout(() => {
        window.location.href = "desktop.html";
      }, 100); // ← este tiempo deja que el sonido arranque antes del cambio
    }, 200); // ← este delay simula el "inicio de sesión" antes del sonido
  });
});