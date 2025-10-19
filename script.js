document.addEventListener("DOMContentLoaded", function () {
  const music = document.getElementById('music');
  const playBtn = document.getElementById('playMusicBtn');
  const backBtn = document.getElementById('back');
  const photos = document.querySelectorAll('.photo');
  let currentPhoto = 0;

  // --- Musik otomatis ---
  const canPlay = sessionStorage.getItem('playMusic');
  if (canPlay === 'true') {
    // Coba autoplay
    setTimeout(() => {
      music.volume = 1;
      music.play()
        .then(() => {
          playBtn.style.display = 'none';
        })
        .catch((e) => {
          console.log("Autoplay gagal:", e);
          playBtn.style.display = 'block'; // tampilkan tombol manual
        });
      sessionStorage.removeItem('playMusic');
    }, 100); // beri delay kecil agar DOM siap
  } else {
    playBtn.style.display = 'block'; // tidak dari klik tombol sebelumnya
  }

  // Tombol manual Play jika autoplay gagal
  playBtn.addEventListener('click', () => {
    music.play()
      .then(() => {
        playBtn.style.display = 'none';
      })
      .catch((e) => {
        alert("Gagal memutar musik: " + e.message);
      });
  });

  // --- Efek balon terbang ---
  startBalloons();

  // --- Slideshow Foto ---
  if (photos.length > 1) {
    setInterval(() => {
      photos[currentPhoto].classList.remove('active');
      currentPhoto = (currentPhoto + 1) % photos.length;
      photos[currentPhoto].classList.add('active');
    }, 3000); // ganti foto setiap 3 detik
  }

  // --- Tombol back ---
  backBtn.addEventListener('click', () => {
    window.location.href = "index.html";
  });
});

function startBalloons() {
  setInterval(createBalloon, 600);
}

function createBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.innerHTML = Math.random() > 0.5 ? '💖' : '🎈';
  balloon.style.left = Math.random() * 100 + 'vw';
  balloon.style.animationDuration = Math.random() * 3 + 4 + 's';
  document.body.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 7000);
}
