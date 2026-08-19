// --- ANIMASI LOVE TERBANG ---
function createHeart() {
  const container = document.getElementById('heartjs');
  if (!container) return;

  const heart = document.createElement('div');
  heart.classList.add('heart');
  
  const hearts = ['❤️', '💖', '💕', '💗'];
  heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
  
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
  
  const duration = Math.random() * 2 + 3;
  heart.style.animationDuration = duration + 's';
  
  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

setInterval(createHeart, 350);


// --- LOGIKA PEMBALIK HALAMAN & PERGESERAN BUKU ---
const book = document.querySelector('.book');
const papers = document.querySelectorAll('.paper');

papers.forEach((paper) => {
  paper.addEventListener('click', () => {
    // 1. Beri z-index tinggi sementara agar tidak glitch
    paper.classList.add('is-flipping');

    // 2. Balikkan kertas
    if (!paper.classList.contains('flipped')) {
      paper.classList.add('flipped');
    } else {
      paper.classList.remove('flipped');
    }

    // 3. Lepas z-index sementara setelah animasi selesai
    setTimeout(() => {
      paper.classList.remove('is-flipping');
    }, 800);

    // 4. Hitung berapa lembar yang terbuka
    const flippedCount = document.querySelectorAll('.paper.flipped').length;

    // 5. Terapkan kelas posisi pergeseran ke .book
    book.classList.remove('page-1', 'page-2', 'page-3', 'page-4');
    if (flippedCount > 0) {
      book.classList.add(`page-${flippedCount}`);
    }
  });
});

// --- AUTOPLAY MUSIK SAAT INTERAKSI PERTAMA ---
const bgMusic = document.getElementById('bg-music');

function playAudioOnFirstInteraction() {
  if (bgMusic) {
    bgMusic.play().then(() => {
      // Setelah berhasil diputar, hapus event listener agar tidak terpanggil ulang
      document.removeEventListener('click', playAudioOnFirstInteraction);
      document.removeEventListener('touchstart', playAudioOnFirstInteraction);
    }).catch((err) => {
      console.log("Autoplay dicegah oleh browser, menunggu interaksi pengguna selanjutnya:", err);
    });
  }
}

// Menjalankan musik saat pengguna pertama kali klik/sentuh layar (Membuka buku, klik background, dll)
document.addEventListener('click', playAudioOnFirstInteraction);
document.addEventListener('touchstart', playAudioOnFirstInteraction);