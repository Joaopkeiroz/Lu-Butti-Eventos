// Dados dos cards
const partyOptions = {
  1: {
    title: "Festa Infantil Completa",
    image: "",
    description:
      "Nossa festa infantil completa inclui 3 horas de animação com brincadeiras educativas, música, dança, teatro de fantoches e muito mais. Nossos animadores são especializados em entreter crianças de 3 a 12 anos, garantindo diversão e segurança. Incluímos jogos interativos, atividades de coordenação motora, contação de histórias e uma programação totalmente personalizada para a idade das crianças presentes.",
  },
  2: {
    title: "Show de Mágica",
    image: "",
    description:
      "Show de mágica profissional com duração de 45 minutos, incluindo truques interativos onde as crianças participam ativamente. Nosso mágico experiente cria um ambiente mágico e divertido, adequado para todas as idades. O espetáculo inclui ilusões visuais, truques com objetos do cotidiano, participação do público e um grande final surpreendente que deixará todos boquiabertos.",
  },
  3: {
    title: "Personagens Temáticos",
    image: "",
    description:
      "Oferecemos uma ampla variedade de personagens: super-heróis, princesas, personagens de desenhos animados e muito mais. Cada personagem vem com figurino profissional e roteiro personalizado para sua festa. Nossos atores são treinados para interpretar fielmente cada personagem, criando uma experiência autêntica e emocionante. Incluímos sessão de fotos, brincadeiras temáticas e distribuição de lembrancinhas.",
  },
  4: {
    title: "Oficinas Criativas",
    image: "",
    description:
      "Oficinas supervisionadas por profissionais qualificados, incluindo pintura facial artística, criação de slime colorido, origami, e outras atividades que desenvolvem a criatividade e coordenação motora das crianças. Cada oficina é adaptada para diferentes faixas etárias e inclui todos os materiais necessários. As crianças levam para casa suas criações como lembrança especial da festa.",
  },
  5: {
    title: "Penteados Infantis",
    image: "",
    description:
      "Oferecemos um mini salão de penteados para as crianças, com opções criativas e rápidas que incluem tranças, aplicação de glitter colorido, sprays neon e acessórios delicados. É uma maneira divertida de as crianças entrarem ainda mais no clima festivo, se sentindo especiais e lindas para curtir o evento.",
  },
  6: {
    title: "Decoração com Arco de Balões",
    image: "",
    description:
      "A decoração com arcos de balões cria um ambiente colorido e temático, combinando perfeitamente com o estilo da festa. Os arcos podem ser posicionados na entrada, no painel do bolo ou espalhados pelo espaço. Utilizamos balões em diferentes tamanhos e cores para formar números, letras ou figuras, deixando a festa com um visual alegre e personalizado.",
  },
  7: {
    title: "Bolos Caseiros Decorados",
    image: "",
    description:
      "Nossos bolos caseiros são feitos com muito carinho, utilizando receitas tradicionais e ingredientes de qualidade. Decorados conforme o tema da festa, oferecemos opções de sabores variados, como chocolate, cenoura e leite ninho, com cobertura em pasta americana ou chantininho. São deliciosos e visualmente incríveis, garantindo um momento especial na celebração.",
  },
  8: {
    title: "Docinhos",
    image: "",
    description:
      "Os docinhos tradicionais, como brigadeiros, beijinhos e outros sabores típicos, são preparados com atenção aos detalhes e personalizáveis para combinar com o tema da festa. Além de deliciosos, eles podem ser embalados em caixinhas especiais, que servem como lembrancinhas para os convidados levarem um pedacinho da festa para casa.",
  },
  9: {
    title: "Pirulitos de Chocolate",
    image: "",
    description:
      "Os pirulitos de chocolate são uma opção divertida e saborosa para complementar as comemorações. Moldados em formatos temáticos e feitos com chocolate ao leite, branco ou colorido, são ideais para distribuir como lembrancinhas ou para serem saboreados durante a festa. Eles vêm embalados com fitas e embalagens especiais para deixar tudo ainda mais encantador.",
  },
};

// Variáveis globais
let isDarkMode = false;
let isMobileMenuOpen = false;

// Inicialização quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  initializeTheme();
  setupEventListeners();
  setupSmoothScrolling();
  setupHeaderScroll();
});

// Configurar tema inicial
function initializeTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    isDarkMode = true;
    document.documentElement.setAttribute("data-theme", "dark");
    updateThemeIcons();
  }
}

// Configurar event listeners
function setupEventListeners() {
  // Theme toggles
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleMobile = document.getElementById("themeToggleMobile");

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }
  if (themeToggleMobile) {
    themeToggleMobile.addEventListener("click", toggleTheme);
  }

  // Mobile menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navMobile = document.getElementById("navMobile");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);
  }

  // Mobile navigation links
  const mobileNavLinks = document.querySelectorAll(".nav-link-mobile");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.getAttribute("href");
      scrollToSection(target.substring(1));
      closeMobileMenu();
    });
  });

  // Desktop navigation links
  const desktopNavLinks = document.querySelectorAll(".nav-link");
  desktopNavLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.getAttribute("href");
      scrollToSection(target.substring(1));
    });
  });

  // Modal close on background click
  const modal = document.getElementById("modal");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Escape key to close modal
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
  });
}

// Toggle tema dark/light
function toggleTheme() {
  isDarkMode = !isDarkMode;

  if (isDarkMode) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  }

  updateThemeIcons();
}

// Atualizar ícones do tema
function updateThemeIcons() {
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleMobile = document.getElementById("themeToggleMobile");

  if (themeToggle) {
    themeToggle.textContent = "trocar cor";
  }
  if (themeToggleMobile) {
    themeToggleMobile.textContent = "trocar cor";
  }
}

// Toggle menu mobile
function toggleMobileMenu() {
  isMobileMenuOpen = !isMobileMenuOpen;
  const navMobile = document.getElementById("navMobile");
  const menuIcon = document.getElementById("menuIcon");

  if (isMobileMenuOpen) {
    navMobile.classList.add("active");
    menuIcon.className = "fas fa-times";
  } else {
    navMobile.classList.remove("active");
    menuIcon.className = "fas fa-bars";
  }
}

// Fechar menu mobile
function closeMobileMenu() {
  isMobileMenuOpen = false;
  const navMobile = document.getElementById("navMobile");
  const menuIcon = document.getElementById("menuIcon");

  navMobile.classList.remove("active");
  menuIcon.className = "fas fa-bars";
}

// Scroll suave para seções
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerHeight = document.querySelector(".header").offsetHeight;
    const elementPosition = element.offsetTop - headerHeight - 20;

    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    });
  }
}

// Configurar scroll suave para links
function setupSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.getAttribute("href").substring(1);
      if (target) {
        scrollToSection(target);
      }
    });
  });
}

// Efeito do header no scroll
function setupHeaderScroll() {
  let lastScrollTop = 0;
  const header = document.getElementById("header");

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header.style.transform = "translateY(-100%)";
    } else {
      // Scrolling up
      header.style.transform = "translateY(0)";
    }

    lastScrollTop = scrollTop;
  });
}

// Abrir modal do card
function openModal(cardId) {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalDescription = document.getElementById("modalDescription");

  const cardData = partyOptions[cardId];

  if (cardData && modal) {
    modalTitle.textContent = cardData.title;
    modalDescription.textContent = cardData.description;

    // Exibir imagem única
    modalImage.src = cardData.image;
    modalImage.alt = cardData.title;

    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevenir scroll do body
  }
}

// Fechar modal
function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "auto"; // Restaurar scroll do body
  }
}

// Abrir WhatsApp
function openWhatsApp() {
  // Substitua pelo número real do WhatsApp
  const phoneNumber = "5521974656059"; // Formato: código do país + DDD + número
  const message = encodeURIComponent(
    "Olá! Gostaria de saber mais sobre os serviços da LuButti Animações para festas infantis."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  window.open(whatsappUrl, "_blank");
}

// Animações de entrada dos cards
function animateCards() {
  const cards = document.querySelectorAll(".card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 100);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(card);
  });
}

// Inicializar animações quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(animateCards, 500);
});

// Função para adicionar efeitos de hover nos botões
function addButtonEffects() {
  const buttons = document.querySelectorAll(
    ".btn-primary, .btn-secondary, .btn-card, .btn-contact"
  );

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px) scale(1.05)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
}

// Inicializar efeitos dos botões
document.addEventListener("DOMContentLoaded", function () {
  addButtonEffects();
});

// Função para detectar se é dispositivo móvel
function isMobileDevice() {
  return window.innerWidth <= 768;
}

// Ajustar comportamento para dispositivos móveis
function setupMobileOptimizations() {
  if (isMobileDevice()) {
    // Remover efeitos hover em dispositivos móveis
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
      card.addEventListener("touchstart", function () {
        this.style.transform = "scale(0.98)";
      });

      card.addEventListener("touchend", function () {
        this.style.transform = "scale(1)";
      });
    });
  }
}

// Inicializar otimizações móveis
document.addEventListener("DOMContentLoaded", function () {
  setupMobileOptimizations();
});

// Redimensionamento da janela
window.addEventListener("resize", function () {
  if (!isMobileDevice() && isMobileMenuOpen) {
    closeMobileMenu();
  }
});

// Preloader simples (opcional)
function showPreloader() {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.3s ease";
}

function hidePreloader() {
  document.body.style.opacity = "1";
}

// Inicializar preloader
document.addEventListener("DOMContentLoaded", function () {
  hidePreloader();
});

// Função para scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Adicionar botão de scroll to top (opcional)
function addScrollToTopButton() {
  const scrollButton = document.createElement("button");
  scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollButton.className = "scroll-to-top";
  scrollButton.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(45deg, var(--gradient-start), var(--gradient-end));
      color: white;
      border: none;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      z-index: 1000;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  `;

  scrollButton.addEventListener("click", scrollToTop);
  document.body.appendChild(scrollButton);

  // Mostrar/esconder botão baseado no scroll
  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      scrollButton.style.opacity = "1";
      scrollButton.style.visibility = "visible";
    } else {
      scrollButton.style.opacity = "0";
      scrollButton.style.visibility = "hidden";
    }
  });
}

// Inicializar botão de scroll to top
document.addEventListener("DOMContentLoaded", function () {
  addScrollToTopButton();
});
