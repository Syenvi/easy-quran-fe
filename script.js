// Easy Quran Website JavaScript - Dengan Animasi dan Swipe Support

// 1. HERO SLIDER dengan Swipe Support
class HeroSlider {
  constructor() {
    this.slides = document.querySelectorAll(".slide");
    this.dots = document.querySelectorAll(".dot");
    this.prevBtn = document.querySelector(".prev-btn");
    this.nextBtn = document.querySelector(".next-btn");
    this.heroSection = document.querySelector("#home");
    this.currentSlide = 0;
    this.autoPlayInterval = null;

    // Touch/Swipe variables
    this.startX = 0;
    this.startY = 0;
    this.endX = 0;
    this.endY = 0;
    this.isDragging = false;
    this.minSwipeDistance = 50;

    this.init();
  }

  init() {
    // Tampilkan slide pertama
    this.showSlide(0);

    // Tombol navigasi
    if (this.prevBtn) {
      this.prevBtn.addEventListener("click", () => this.prevSlide());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener("click", () => this.nextSlide());
    }

    // Dots navigation
    this.dots.forEach((dot, index) => {
      dot.addEventListener("click", () => this.goToSlide(index));
    });

    // Auto play
    this.startAutoPlay();

    // Pause saat hover
    if (this.heroSection) {
      this.heroSection.addEventListener("mouseenter", () =>
        this.stopAutoPlay()
      );
      this.heroSection.addEventListener("mouseleave", () =>
        this.startAutoPlay()
      );
    }

    // Touch/Swipe events
    this.setupSwipeEvents();
  }

  setupSwipeEvents() {
    if (!this.heroSection) return;

    // Mouse events (untuk laptop/desktop)
    this.heroSection.addEventListener("mousedown", (e) => this.handleStart(e));
    this.heroSection.addEventListener("mousemove", (e) => this.handleMove(e));
    this.heroSection.addEventListener("mouseup", (e) => this.handleEnd(e));
    this.heroSection.addEventListener("mouseleave", (e) => this.handleEnd(e));

    // Touch events (untuk mobile/tablet)
    this.heroSection.addEventListener(
      "touchstart",
      (e) => this.handleStart(e),
      { passive: true }
    );
    this.heroSection.addEventListener("touchmove", (e) => this.handleMove(e), {
      passive: true,
    });
    this.heroSection.addEventListener("touchend", (e) => this.handleEnd(e), {
      passive: true,
    });

    // Prevent default drag behavior
    this.heroSection.addEventListener("dragstart", (e) => e.preventDefault());
  }

  handleStart(e) {
    this.isDragging = true;
    this.stopAutoPlay();

    const clientX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    const clientY = e.type.includes("mouse") ? e.clientY : e.touches[0].clientY;

    this.startX = clientX;
    this.startY = clientY;

    // Add cursor style
    this.heroSection.style.cursor = "grabbing";
  }

  handleMove(e) {
    if (!this.isDragging) return;

    const clientX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    const clientY = e.type.includes("mouse") ? e.clientY : e.touches[0].clientY;

    this.endX = clientX;
    this.endY = clientY;
  }

  handleEnd(e) {
    if (!this.isDragging) return;

    this.isDragging = false;
    this.heroSection.style.cursor = "grab";

    const deltaX = this.endX - this.startX;
    const deltaY = this.endY - this.startY;

    // Check if it's a horizontal swipe (not vertical scroll)
    if (
      Math.abs(deltaX) > Math.abs(deltaY) &&
      Math.abs(deltaX) > this.minSwipeDistance
    ) {
      if (deltaX > 0) {
        // Swipe right - previous slide
        this.prevSlide();
      } else {
        // Swipe left - next slide
        this.nextSlide();
      }
    }

    // Restart autoplay after interaction
    setTimeout(() => {
      this.startAutoPlay();
    }, 1000);
  }

  showSlide(slideIndex) {
    // Sembunyikan semua slide
    this.slides.forEach((slide, index) => {
      slide.style.opacity = "0";
      slide.style.transform = "translateX(0)";

      // Reset animasi text
      const title = slide.querySelector(".hero-title");
      const subtitle = slide.querySelector(".hero-subtitle");
      const button = slide.querySelector(".hero-button");

      if (title) {
        title.style.opacity = "0";
        title.style.transform = "translateY(30px)";
      }
      if (subtitle) {
        subtitle.style.opacity = "0";
        subtitle.style.transform = "translateY(30px)";
      }
      if (button) {
        button.style.opacity = "0";
        button.style.transform = "translateY(30px)";
      }
    });

    // Reset semua dots
    this.dots.forEach((dot) => {
      dot.classList.remove("bg-opacity-100");
      dot.classList.add("bg-opacity-50");
    });

    // Tampilkan slide yang dipilih dengan animasi
    if (this.slides[slideIndex]) {
      const currentSlideEl = this.slides[slideIndex];
      currentSlideEl.style.opacity = "1";
      currentSlideEl.style.transform = "translateX(0)";

      // Animasi text dengan delay
      const title = currentSlideEl.querySelector(".hero-title");
      const subtitle = currentSlideEl.querySelector(".hero-subtitle");
      const button = currentSlideEl.querySelector(".hero-button");

      setTimeout(() => {
        if (title) {
          title.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
          title.style.opacity = "1";
          title.style.transform = "translateY(0)";
        }
      }, 200);

      setTimeout(() => {
        if (subtitle) {
          subtitle.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
          subtitle.style.opacity = "1";
          subtitle.style.transform = "translateY(0)";
        }
      }, 400);

      setTimeout(() => {
        if (button) {
          button.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
          button.style.opacity = "1";
          button.style.transform = "translateY(0)";
        }
      }, 600);

      // Update dot
      if (this.dots[slideIndex]) {
        this.dots[slideIndex].classList.remove("bg-opacity-50");
        this.dots[slideIndex].classList.add("bg-opacity-100");
      }
    }

    this.currentSlide = slideIndex;
  }

  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.slides.length;
    this.goToSlide(nextIndex);
  }

  prevSlide() {
    const prevIndex =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.goToSlide(prevIndex);
  }

  goToSlide(slideIndex) {
    this.showSlide(slideIndex);
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

// 2. TESTIMONIAL SLIDER
class TestimonialSlider {
  constructor() {
    this.testimonials = document.querySelectorAll(".testimonial-card");
    this.currentTestimonial = 0;

    if (this.testimonials.length > 1) {
      this.init();
    }
  }

  init() {
    // Tampilkan testimonial pertama
    if (this.testimonials[0]) {
      this.testimonials[0].classList.add("active");
    }

    // Auto rotate testimonials setiap 6 detik
    setInterval(() => {
      this.nextTestimonial();
    }, 6000);
  }

  nextTestimonial() {
    // Sembunyikan testimonial saat ini dengan animasi
    this.testimonials[this.currentTestimonial].style.transform =
      "translateY(20px)";
    this.testimonials[this.currentTestimonial].style.opacity = "0";

    setTimeout(() => {
      this.testimonials[this.currentTestimonial].classList.remove("active");

      // Pindah ke testimonial berikutnya
      this.currentTestimonial =
        (this.currentTestimonial + 1) % this.testimonials.length;

      // Tampilkan testimonial baru dengan animasi
      this.testimonials[this.currentTestimonial].classList.add("active");
      setTimeout(() => {
        this.testimonials[this.currentTestimonial].style.transform =
          "translateY(0)";
        this.testimonials[this.currentTestimonial].style.opacity = "1";
      }, 50);
    }, 300);
  }
}

// 3. ADVANCED SCROLL ANIMATIONS
class ScrollAnimations {
  constructor() {
    this.animatedElements = new Set();
    this.init();
  }

  init() {
    // Intersection Observer untuk animasi saat scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!this.animatedElements.has(entry.target)) {
              this.animateElement(entry.target);
              this.animatedElements.add(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    // Observe semua elemen dengan class animasi
    const animateElements = document.querySelectorAll(
      ".fade-in-up, .slide-in-left, .slide-in-right, .animate-on-scroll"
    );

    animateElements.forEach((el) => {
      // Set initial state
      if (el.classList.contains("fade-in-up")) {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
      } else if (el.classList.contains("slide-in-left")) {
        el.style.opacity = "0";
        el.style.transform = "translateX(-40px)";
      } else if (el.classList.contains("slide-in-right")) {
        el.style.opacity = "0";
        el.style.transform = "translateX(40px)";
      } else if (el.classList.contains("animate-on-scroll")) {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
      }

      observer.observe(el);
    });
  }

  animateElement(element) {
    const delay = parseInt(element.dataset.delay) || 0;

    setTimeout(() => {
      if (element.classList.contains("fade-in-up")) {
        element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      } else if (element.classList.contains("slide-in-left")) {
        element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        element.style.opacity = "1";
        element.style.transform = "translateX(0)";
      } else if (element.classList.contains("slide-in-right")) {
        element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        element.style.opacity = "1";
        element.style.transform = "translateX(0)";
      } else if (element.classList.contains("animate-on-scroll")) {
        element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
        element.classList.add("animate-in");
      }

      // Animasi staggered untuk cards
      this.animateCards(element);
    }, delay);
  }

  animateCards(container) {
    const cards = container.querySelectorAll(
      ".pillar-card, .event-card, .program-card, .study-card, .news-card"
    );

    cards.forEach((card, index) => {
      const cardDelay = parseInt(card.dataset.delay) || index * 100;
      setTimeout(() => {
        card.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, cardDelay);
    });
  }
}

// 4. SMOOTH SCROLLING
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        const targetId = link.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          const headerHeight = 80;
          const targetPosition = targetElement.offsetTop - headerHeight;

          // Smooth scroll dengan easing
          this.smoothScrollTo(targetPosition, 1000);
        }
      });
    });
  }

  smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutQuad(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t + b;
      t--;
      return (-c / 2) * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  }
}

// 5. MOBILE MENU dengan Animasi
class MobileMenu {
  constructor() {
    this.hamburger = document.querySelector(".hamburger");
    this.mobileMenu = document.querySelector("#mobile-menu");
    this.isOpen = false;

    this.init();
  }

  init() {
    if (this.hamburger) {
      this.hamburger.addEventListener("click", () => {
        this.toggleMenu();
      });
    }

    // Tutup menu saat link diklik
    const navLinks = document.querySelectorAll("#mobile-menu a");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        this.closeMenu();
      });
    });
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      this.openMenu();
    } else {
      this.closeMenu();
    }
  }

  openMenu() {
    // Animasi hamburger menjadi X
    const spans = this.hamburger.querySelectorAll("span");
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)";

    // Tampilkan menu dengan animasi
    if (this.mobileMenu) {
      this.mobileMenu.classList.remove("hidden");
      this.mobileMenu.style.opacity = "0";
      this.mobileMenu.style.transform = "translateY(-10px)";

      setTimeout(() => {
        this.mobileMenu.style.transition = "all 0.3s ease";
        this.mobileMenu.style.opacity = "1";
        this.mobileMenu.style.transform = "translateY(0)";
      }, 10);
    }
  }

  closeMenu() {
    this.isOpen = false;

    // Reset hamburger
    const spans = this.hamburger.querySelectorAll("span");
    spans.forEach((span) => {
      span.style.transform = "none";
      span.style.opacity = "1";
    });

    // Sembunyikan menu dengan animasi
    if (this.mobileMenu) {
      this.mobileMenu.style.opacity = "0";
      this.mobileMenu.style.transform = "translateY(-10px)";

      setTimeout(() => {
        this.mobileMenu.classList.add("hidden");
      }, 300);
    }
  }
}

// 6. BUTTON HANDLERS dengan Animasi
class ButtonHandlers {
  constructor() {
    this.init();
  }

  init() {
    // Handle semua button clicks
    const buttons = document.querySelectorAll(
      "button:not(.prev-btn):not(.next-btn):not(.hamburger):not(.dot)"
    );

    buttons.forEach((button) => {
      // Tambah ripple effect
      button.addEventListener("click", (e) => {
        this.createRipple(e, button);

        setTimeout(() => {
          const buttonText = button.textContent.trim();
          this.handleButtonClick(buttonText);
        }, 150);
      });
    });

    // Handle "Baca Selengkapnya" links
    const readMoreLinks = document.querySelectorAll('a[href="#"]');
    readMoreLinks.forEach((link) => {
      if (link.textContent.includes("Baca Selengkapnya")) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          this.showMessage("Artikel lengkap akan segera tersedia!");
        });
      }
    });
  }

  createRipple(event, button) {
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    button.style.position = "relative";
    button.style.overflow = "hidden";
    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  handleButtonClick(buttonText) {
    let message = "";

    if (buttonText.includes("Mulai Belajar") || buttonText.includes("Mulai")) {
      message = "Selamat datang! Anda akan diarahkan ke halaman pembelajaran.";
    } else if (buttonText.includes("Daftar")) {
      message = "Terima kasih! Formulir pendaftaran akan segera dibuka.";
    } else if (
      buttonText.includes("Gabung") ||
      buttonText.includes("Bergabung")
    ) {
      message = "Selamat! Anda akan bergabung dengan komunitas Easy Quran.";
    } else if (buttonText.includes("Ikuti")) {
      message =
        "Anda akan mengikuti kajian ini. Notifikasi akan dikirim ke email Anda.";
    } else if (buttonText.includes("Pelajari")) {
      message = "Informasi lebih detail akan segera dikirimkan.";
    } else {
      message = "Terima kasih atas minat Anda terhadap Easy Quran!";
    }

    this.showMessage(message);
  }

  showMessage(message) {
    // Buat modal dengan animasi advanced
    const modal = document.createElement("div");
    modal.className =
      "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm";
    modal.style.opacity = "0";

    modal.innerHTML = `
            <div class="bg-white p-8 rounded-xl max-w-md mx-4 text-center transform scale-90 shadow-2xl">
                <div class="text-4xl mb-4 animate-bounce">📖</div>
                <h3 class="text-xl font-semibold text-gray-800 mb-4">Easy Quran</h3>
                <p class="text-gray-600 mb-6">${message}</p>
                <button onclick="this.closest('.fixed').remove()" 
                        class="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg">
                    OK
                </button>
            </div>
        `;

    document.body.appendChild(modal);

    // Animasi modal muncul
    setTimeout(() => {
      modal.style.transition = "opacity 0.3s ease";
      modal.style.opacity = "1";

      const modalContent = modal.querySelector("div > div");
      if (modalContent) {
        modalContent.style.transition =
          "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)";
        modalContent.style.transform = "scale(1)";
      }
    }, 10);

    // Tutup modal saat klik background
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        this.closeModal(modal);
      }
    });

    // Auto close setelah 5 detik
    setTimeout(() => {
      if (modal.parentNode) {
        this.closeModal(modal);
      }
    }, 5000);
  }

  closeModal(modal) {
    modal.style.opacity = "0";
    const modalContent = modal.querySelector("div > div");
    if (modalContent) {
      modalContent.style.transform = "scale(0.9)";
    }

    setTimeout(() => {
      modal.remove();
    }, 300);
  }
}

// 7. HEADER SCROLL EFFECT dengan Animasi
class HeaderScrollEffect {
  constructor() {
    this.header = document.querySelector("header");
    this.lastScrollY = window.scrollY;
    this.init();
  }

  init() {
    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        this.header.style.background = "rgba(15, 118, 110, 0.95)";
        this.header.style.backdropFilter = "blur(10px)";
        this.header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
      } else {
        this.header.style.background = "rgba(15, 118, 110, 0.9)";
        this.header.style.backdropFilter = "none";
        this.header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
      }

      // Hide/show header on scroll
      if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
        this.header.style.transform = "translateY(-100%)";
      } else {
        this.header.style.transform = "translateY(0)";
      }

      this.lastScrollY = currentScrollY;
    });
  }
}

// INITIALIZE SEMUA FUNCTIONALITY
document.addEventListener("DOMContentLoaded", () => {
  console.log("🕌 Easy Quran Website Loading...");

  // Initialize semua components
  const heroSlider = new HeroSlider();
  new TestimonialSlider();
  new SmoothScroll();
  new MobileMenu();
  new ScrollAnimations();
  new ButtonHandlers();
  new HeaderScrollEffect();

  // Store hero slider instance globally for keyboard navigation
  window.heroSliderInstance = heroSlider;

  console.log("✅ Easy Quran Website Ready!");
  console.log("📱 Responsive design active");
  console.log("🎯 All interactions ready");
  console.log("👆 Swipe/drag support enabled");
  console.log("✨ Advanced animations loaded");

  // Loading animation
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// RESPONSIVE HANDLER
window.addEventListener("resize", () => {
  // Reset mobile menu jika layar diperbesar
  if (window.innerWidth > 768) {
    const mobileMenu = document.querySelector("#mobile-menu");
    const hamburger = document.querySelector(".hamburger");

    if (mobileMenu) {
      mobileMenu.classList.add("hidden");
      mobileMenu.style.opacity = "0";
    }
    if (hamburger) {
      const spans = hamburger.querySelectorAll("span");
      spans.forEach((span) => {
        span.style.transform = "none";
        span.style.opacity = "1";
      });
    }
  }
});

// KEYBOARD NAVIGATION
document.addEventListener("keydown", (e) => {
  // ESC untuk tutup modal
  if (e.key === "Escape") {
    const modal = document.querySelector(".fixed.inset-0");
    if (modal) {
      modal.style.opacity = "0";
      setTimeout(() => modal.remove(), 300);
    }
  }

  // Arrow keys untuk hero slider
  const heroSlider = window.heroSliderInstance;
  if (heroSlider && !e.target.matches("input, textarea")) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      heroSlider.prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      heroSlider.nextSlide();
    }
  }
});

// PERFORMANCE OPTIMIZATION
// Throttle scroll events
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
  // Scroll optimizations here
}, 16); // ~60fps

window.addEventListener("scroll", throttledScroll);

console.log("🚀 Easy Quran - Platform Pembelajaran Al-Quran Terdepan");
console.log("📚 Belajar Al-Quran Jadi Lebih Mudah!");
console.log("✨ Dengan Animasi dan Interaksi Modern!");
