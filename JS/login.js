
    // simple click -> go to desktop.html
    document.getElementById('loginBtn').addEventListener('click', () => {
      // small visual feedback
        const btn = document.getElementById('loginBtn');
        btn.style.transform = 'scale(0.96)';
        setTimeout(() => window.location.href = 'desktop.html', 300);
        });
