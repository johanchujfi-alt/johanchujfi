onload = () =>{
    document.body.classList.remove("container");
};

// Audio play handling: start on first user interaction and toggle button
document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    const btn = document.getElementById('audio-play');
    if (!audio || !btn) return;

    const onPlay = async () => {
        try {
            await audio.play();
            btn.textContent = 'Pausar ♪';
        } catch (e) {
            // Autoplay blocked; wait for user gesture
        }
    };

    // Try to play once (may be blocked)
    onPlay();

    btn.addEventListener('click', async () => {
        if (audio.paused) {
            await audio.play();
            btn.textContent = 'Pausar ♪';
        } else {
            audio.pause();
            btn.textContent = 'Reproducir ♫';
        }
    });

    // Also play on any first user interaction as a fallback
    const resumeOnGesture = () => {
        if (audio.paused) audio.play().catch(() => {});
        window.removeEventListener('click', resumeOnGesture);
        window.removeEventListener('keydown', resumeOnGesture);
    };
    window.addEventListener('click', resumeOnGesture);
    window.addEventListener('keydown', resumeOnGesture);
});