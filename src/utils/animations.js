// Utilidades de animación y efectos visuales

// Configuración de animaciones de scroll
export const scrollAnimationConfig = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

// Función para inicializar animaciones de scroll
export const initScrollAnimations = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, scrollAnimationConfig);

  // Observar todos los elementos con animación
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  return observer;
};

// Función para crear efecto de máquina de escribir
export const typewriterEffect = (element, texts, speed = 100, delay = 2000) => {
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isEnd = false;

  function type() {
    isEnd = false;
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      element.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = speed;

    if (isDeleting) {
      typeSpeed /= 2;
    }

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = delay;
      isEnd = true;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
};

// Función para crear partículas animadas
export const createParticles = (container, count = 50) => {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'absolute w-1 h-1 bg-white/20 rounded-full animate-float';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 3 + 's';
    particle.style.animationDuration = (3 + Math.random() * 2) + 's';
    container.appendChild(particle);
  }
};

// Función para animar barras de progreso
export const animateProgressBars = () => {
  const progressBars = document.querySelectorAll('.progress-bar');
  
  progressBars.forEach((bar, index) => {
    const targetWidth = bar.dataset.progress || '0';
    
    setTimeout(() => {
      bar.style.width = targetWidth + '%';
    }, index * 100);
  });
};

// Función para efecto de parallax
export const initParallax = () => {
  const parallaxElements = document.querySelectorAll('.parallax');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
      const rate = scrolled * -0.5;
      element.style.transform = `translateY(${rate}px)`;
    });
  });
};

// Función para animar números contadores
export const animateCounters = () => {
  const counters = document.querySelectorAll('.counter');
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = parseInt(counter.dataset.duration) || 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    
    updateCounter();
  });
};

// Función para efecto de onda al hacer clic
export const createRippleEffect = (event) => {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
  circle.classList.add('ripple');
  
  const ripple = button.getElementsByClassName('ripple')[0];
  if (ripple) {
    ripple.remove();
  }
  
  button.appendChild(circle);
};

// Función para animar cards al hacer hover
export const initCardHoverEffects = () => {
  const cards = document.querySelectorAll('.card-hover');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) scale(1.02)';
      card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
      card.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });
  });
};

// Función para animar el header al hacer scroll
export const initHeaderScrollEffect = () => {
  const header = document.querySelector('header');
  let lastScrollY = window.scrollY;
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
  });
};

// Función para animar elementos con stagger
export const staggerAnimation = (elements, delay = 100) => {
  elements.forEach((element, index) => {
    element.style.animationDelay = `${index * delay}ms`;
    element.classList.add('animate-on-scroll');
  });
};

// Función para crear efecto de glitch
export const glitchEffect = (element) => {
  const glitchTexts = ['ERROR', '404', 'GLITCH', 'SYSTEM FAILURE'];
  let glitchIndex = 0;
  
  setInterval(() => {
    element.textContent = glitchTexts[glitchIndex];
    element.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
    element.style.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    
    glitchIndex = (glitchIndex + 1) % glitchTexts.length;
    
    setTimeout(() => {
      element.style.transform = 'translate(0, 0)';
      element.style.color = '';
    }, 100);
  }, 2000);
};

// Función para animar gradientes
export const animateGradient = (element, colors) => {
  let colorIndex = 0;
  
  setInterval(() => {
    const currentColor = colors[colorIndex];
    const nextColor = colors[(colorIndex + 1) % colors.length];
    
    element.style.background = `linear-gradient(45deg, ${currentColor}, ${nextColor})`;
    colorIndex = (colorIndex + 1) % colors.length;
  }, 3000);
};

// Función para crear efecto de máquina de escribir con errores
export const typewriterWithErrors = (element, texts, errorRate = 0.1) => {
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let hasError = false;
  let errorChar = '';

  function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      if (hasError) {
        element.textContent = element.textContent.slice(0, -1);
        hasError = false;
      } else {
        element.textContent = currentText.substring(0, element.textContent.length - 1);
      }
    } else {
      if (Math.random() < errorRate && !hasError && charIndex < currentText.length) {
        // Introducir error
        const chars = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*()';
        errorChar = chars[Math.floor(Math.random() * chars.length)];
        element.textContent = currentText.substring(0, charIndex) + errorChar;
        hasError = true;
        setTimeout(() => {
          element.textContent = currentText.substring(0, charIndex);
          hasError = false;
          charIndex++;
          setTimeout(type, 100);
        }, 500);
        return;
      } else if (!hasError) {
        element.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
      }
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && element.textContent.length === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      charIndex = 0;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
};