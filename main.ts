// Esperar a que el DOM cargue
document.addEventListener('DOMContentLoaded', () => {
  // Referencias a elementos
  const introScreen = document.getElementById('intro-screen');
  const mainContent = document.getElementById('main-content');
  const startBtn = document.getElementById('start-btn');
  const cake = document.getElementById('cake');
  const cakeMessage = document.getElementById('cake-message');
  const siuuuBtn = document.getElementById('siuuu-btn');
  const confettiContainer = document.getElementById('confetti-container');
  const floatingBalls = document.querySelector('.floating-balls');
  const galleryGrid = document.getElementById('gallery-grid');
  const memesGrid = document.getElementById('memes-grid');

  // Colores de Cruz Azul para confeti
  const colors = ['#0033A0', '#C8102E', '#FFFFFF', '#FFD700', '#1E5BC6'];

  // Fotos de Carlitos con captions graciosos
  const carlitosPhotos = [
    { caption: '"El fan #1 de Cruz Azul"', rotate: 'left', icon: '💙' },
    { caption: '"Siempre hidratado... con garrafon"', rotate: 'right', icon: '💧' },
    { caption: '"Cargando con los problemas"', rotate: 'left', icon: '💪' },
    { caption: '"El misterioso enmascarado"', rotate: 'right', icon: '🎭' },
    { caption: '"Modo serio activado"', rotate: 'left', icon: '😎' },
    { caption: '"El gamer profesional"', rotate: 'right', icon: '🎮' }
  ];

  // Memes de Cruz Azul (con placeholders ya que las URLs externas no cargan)
  const memes = [
    { icon: '🛏️', title: 'FAN #1', caption: '"El verdadero amor azul"' },
    { icon: '🐕', title: 'MASCOTA', caption: '"Hasta las mascotas sufren"' },
    { icon: '⚽', title: 'CR7', caption: '"El refuerzo que necesitamos"' }
  ];

  // Cargar galería de fotos de Carlitos
  function loadGallery(): void {
    if (!galleryGrid) return;

    for (const [index, photo] of carlitosPhotos.entries()) {
      const item = document.createElement('div');
      item.className = `gallery-item rotate-${photo.rotate}`;
      item.innerHTML = `
        <div class="photo-placeholder" data-index="${index}">
          <div class="placeholder-content">
            <span class="placeholder-icon">${photo.icon}</span>
            <span class="placeholder-text">Foto #${index + 1}</span>
          </div>
        </div>
        <p class="photo-caption">${photo.caption}</p>
      `;
      galleryGrid.appendChild(item);
    }
  }

  // Cargar memes
  function loadMemes(): void {
    if (!memesGrid) return;

    for (const meme of memes) {
      const card = document.createElement('div');
      card.className = 'meme-card shake-hover';
      card.innerHTML = `
        <div class="meme-placeholder">
          <span class="meme-icon">${meme.icon}</span>
          <span class="meme-title">${meme.title}</span>
        </div>
        <p class="meme-caption">${meme.caption}</p>
      `;
      memesGrid.appendChild(card);
    }
  }

  // Crear bolas flotantes en el hero
  function createFloatingBalls(): void {
    if (!floatingBalls) return;

    for (let i = 0; i < 15; i++) {
      const ball = document.createElement('div');
      ball.className = 'floating-ball';
      ball.style.width = `${Math.random() * 50 + 20}px`;
      ball.style.height = ball.style.width;
      ball.style.background = colors[Math.floor(Math.random() * colors.length)];
      ball.style.left = `${Math.random() * 100}%`;
      ball.style.top = `${Math.random() * 100}%`;
      ball.style.animationDelay = `${Math.random() * 5}s`;
      ball.style.animationDuration = `${Math.random() * 4 + 4}s`;
      floatingBalls.appendChild(ball);
    }
  }

  // Crear confeti
  function createConfetti(): void {
    if (!confettiContainer) return;

    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = `${Math.random() * 10 + 5}px`;
        confetti.style.height = `${Math.random() * 10 + 5}px`;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;
        confetti.style.animationDelay = `${Math.random() * 0.5}s`;

        confettiContainer.appendChild(confetti);

        // Limpiar confeti después de la animación
        setTimeout(() => {
          confetti.remove();
        }, 5000);
      }, i * 30);
    }
  }

  // Crear lluvia de confeti continua
  function startConfettiRain(): void {
    createConfetti();
    // Repetir cada 8 segundos
    setInterval(createConfetti, 8000);
  }

  // Cargar contenido inicial
  loadGallery();
  loadMemes();

  // Evento del botón de inicio
  if (startBtn && introScreen && mainContent) {
    startBtn.addEventListener('click', () => {
      // Animación de salida
      introScreen.classList.add('fade-out');

      setTimeout(() => {
        introScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');

        // Iniciar efectos
        createFloatingBalls();
        startConfettiRain();

        // Scroll suave al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 500);
    });
  }

  // Evento del pastel - apagar velas
  let candlesLit = true;

  if (cake && cakeMessage) {
    cake.addEventListener('click', () => {
      if (candlesLit) {
        // Apagar velas una por una
        const flames = document.querySelectorAll('.flame');
        let index = 0;
        for (const flame of flames) {
          const currentIndex = index;
          setTimeout(() => {
            flame.classList.add('off');
            // Última vela apagada
            if (currentIndex === flames.length - 1) {
              setTimeout(() => {
                cakeMessage.classList.remove('hidden');
                createConfetti();
              }, 300);
            }
          }, currentIndex * 150);
          index++;
        }
        candlesLit = false;
      } else {
        // Encender velas de nuevo
        const flames = document.querySelectorAll('.flame');
        for (const flame of flames) {
          flame.classList.remove('off');
        }
        cakeMessage.classList.add('hidden');
        candlesLit = true;
      }
    });
  }

  // Evento del botón SIUUU
  if (siuuuBtn) {
    siuuuBtn.addEventListener('click', () => {
      siuuuBtn.classList.add('celebrating');
      createConfetti();

      // Crear texto SIUUU flotante
      createFloatingSiuuu();

      setTimeout(() => {
        siuuuBtn.classList.remove('celebrating');
      }, 500);
    });
  }

  // Crear texto SIUUU flotante
  function createFloatingSiuuu(): void {
    const siuuuTexts = ['SIUUUU!', 'GOOOL!', 'ARRIBA LA MAQUINA!', 'VAMOS CARLITOS!', 'CR7!', '16 AÑOS!'];

    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const text = document.createElement('div');
        text.textContent = siuuuTexts[Math.floor(Math.random() * siuuuTexts.length)];
        text.style.position = 'fixed';
        text.style.left = `${Math.random() * 80 + 10}%`;
        text.style.top = '80%';
        text.style.fontFamily = 'Bangers, cursive';
        text.style.fontSize = `${Math.random() * 20 + 20}px`;
        text.style.color = colors[Math.floor(Math.random() * colors.length)];
        text.style.textShadow = '2px 2px 0 #000';
        text.style.zIndex = '1000';
        text.style.pointerEvents = 'none';
        text.style.animation = 'floatUp 2s ease-out forwards';

        document.body.appendChild(text);

        setTimeout(() => {
          text.remove();
        }, 2000);
      }, i * 100);
    }
  }

  // Agregar estilos de animación para el texto flotante y placeholders
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0% {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      100% {
        opacity: 0;
        transform: translateY(-300px) scale(1.5);
      }
    }

    .photo-placeholder {
      width: 100%;
      height: 300px;
      background: linear-gradient(135deg, #0033A0 0%, #1E5BC6 50%, #C8102E 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      overflow: hidden;
    }

    .photo-placeholder::before {
      content: '';
      position: absolute;
      width: 200%;
      height: 200%;
      background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
      animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
      0% { transform: translateX(-100%) rotate(45deg); }
      100% { transform: translateX(100%) rotate(45deg); }
    }

    .placeholder-content {
      text-align: center;
      z-index: 1;
    }

    .placeholder-icon {
      font-size: 4rem;
      display: block;
      margin-bottom: 10px;
    }

    .placeholder-text {
      font-family: 'Bangers', cursive;
      font-size: 1.5rem;
      color: white;
      text-shadow: 2px 2px 0 rgba(0,0,0,0.3);
    }

    .meme-placeholder {
      width: 100%;
      height: 300px;
      background: linear-gradient(135deg, #0033A0 0%, #001F5B 100%);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: relative;
      overflow: hidden;
    }

    .meme-icon {
      font-size: 5rem;
      margin-bottom: 10px;
    }

    .meme-title {
      font-family: 'Bangers', cursive;
      font-size: 2rem;
      color: #FFD700;
      text-shadow: 2px 2px 0 rgba(0,0,0,0.5);
    }
  `;
  document.head.appendChild(style);

  // Efecto parallax suave en scroll
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section') as HTMLElement;

        if (hero && scrolled < window.innerHeight) {
          hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
        }

        ticking = false;
      });
      ticking = true;
    }
  });

  // Animación de entrada para elementos al hacer scroll
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    }
  }, observerOptions);

  // Observar secciones
  const sections = document.querySelectorAll('section');
  for (const section of sections) {
    (section as HTMLElement).style.opacity = '0';
    (section as HTMLElement).style.transform = 'translateY(50px)';
    (section as HTMLElement).style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  }

  // Clase para animar entrada
  const animateStyle = document.createElement('style');
  animateStyle.textContent = `
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(animateStyle);

  // Easter egg: Konami code
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        // Easter egg activado!
        document.body.style.animation = 'rainbow 2s infinite';
        createConfetti();
        createConfetti();
        createConfetti();

        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
          @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
          }
        `;
        document.head.appendChild(rainbowStyle);

        setTimeout(() => {
          document.body.style.animation = '';
        }, 5000);

        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  // Agregar efecto de brillo a las fotos al pasar el mouse
  const images = document.querySelectorAll('.gallery-item img, .meme-card img');
  for (const img of images) {
    img.addEventListener('mouseenter', () => {
      (img as HTMLElement).style.filter = 'brightness(1.1)';
    });
    img.addEventListener('mouseleave', () => {
      (img as HTMLElement).style.filter = 'brightness(1)';
    });
  }
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const introScreen = document.getElementById("intro-screen");
  const mainContent = document.getElementById("main-content");

  if (!startBtn || !introScreen || !mainContent) {
    console.error("No se encontraron los elementos");
    return;
  }

  startBtn.addEventListener("click", () => {
    introScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
  });
});

