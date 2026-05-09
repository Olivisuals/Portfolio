document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("videoModal");
    const modalVideo = document.getElementById("modalVideo");
    const closeBtn = document.querySelector(".close-modal");

    // Gestione dell'apertura video
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', () => {
            const videoId = card.getAttribute('data-video-id');
            if (videoId) {
                // USA L'URL DI EMBED: questo evita l'errore del "locale"
                modalVideo.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
                modal.style.display = "block";
                document.body.style.overflow = "hidden"; // Blocca lo scroll del sito sotto
            }
        });
    });

    // Funzione per chiudere e resettare il video
    const closeModal = () => {
        modal.style.display = "none";
        modalVideo.src = ""; // Fondamentale per fermare l'audio del video
        document.body.style.overflow = "auto";
    };

    closeBtn.addEventListener('click', closeModal);

    // Chiudi se clicchi fuori dal rettangolo del video
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
});