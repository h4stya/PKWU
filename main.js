document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.presentation-card');

    cards.forEach(card => {
        const header = card.querySelector('.card-header');
        const content = card.querySelector('.card-content');

        header.addEventListener('click', () => {
            // Cek apakah kartu yang diklik sudah aktif
            const isActive = card.classList.contains('active');

            // Opsional: Tutup semua kartu lain
            // for (let otherCard of cards) {
            //     otherCard.classList.remove('active');
            //     otherCard.querySelector('.card-content').style.maxHeight = null;
            // }
            
            // Toggle kartu yang diklik
            if (isActive) {
                card.classList.remove('active');
                content.style.maxHeight = null;
            } else {
                card.classList.add('active');
                // Atur max-height agar transisi berjalan
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});