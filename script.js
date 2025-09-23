document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {threshold: 0.2});
  elements.forEach(element => { observer.observe(element); });

  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('menu-active');
  });
  document.addEventListener('click', (e) => {
    if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
      langMenu.classList.remove('menu-active');
    }
  });

  const translations = {
    en: {
      aboutMeTitle: "About me",
      aboutMeText: "My name is Dmitry, I am 16 years old and I am starting my journey in frontend development. This is my website, and it will be updated regularly as my skills and experiences grow. On this site, there will be information about me, my contacts, a bit about games, and so on.",
      myDevicesTitle: "My Devices",
      pcCharTitle: "PC Characteristics:",
      devicesTitle: "Devices:",
      hoverText: "Hover over the images",
      projectsTitle: "Projects",
      comingSoon: "COMING SOON!!!",
      contactTitle: "My Contact",
      onlineText: "Online 24/7, I respond to everyone and always. If you want to ask something or just chat, feel free to message me",
      navAbout: "About me",
      navDevices: "My devices",
      navProjects: "Projects",
      navContact: "Contact",
      languageBtn: "🌐 Language"
    },
    ru: {
      aboutMeTitle: "Обо мне",
      aboutMeText: "Меня зовут Дмитрий, мне 16 лет, и я начинаю свой путь во фронтенд-разработке. Это мой сайт, он будет регулярно обновляться по мере роста моих навыков и опыта. Здесь будет информация обо мне, мои контакты, немного об играх и многое другое.",
      myDevicesTitle: "Мои устройства",
      pcCharTitle: "Характеристики ПК:",
      devicesTitle: "Устройства:",
      hoverText: "Наведись на изображения",
      projectsTitle: "Проекты",
      comingSoon: "СКОРО БУДЕТ!!!",
      contactTitle: "Мои контакты",
      onlineText: "Онлайн 24/7, отвечаю всем и всегда. Если хочешь что-то спросить или просто поболтать — пиши!",
      navAbout: "Обо мне",
      navDevices: "Мои устройства",
      navProjects: "Проекты",
      navContact: "Контакты",
      languageBtn: "🌐 Язык"
    }
  };

  function setLanguage(lang) {
    document.querySelector('nav.top-panel li a[href="#about-me"]').textContent = translations[lang].navAbout;
    document.querySelector('nav.top-panel li a[href="#my-devices"]').textContent = translations[lang].navDevices;
    document.querySelector('nav.top-panel li a[href="#projects"]').textContent = translations[lang].navProjects;
    document.querySelector('nav.top-panel li a[href="#contact"]').textContent = translations[lang].navContact;
    document.querySelector('#about-me h1').textContent = translations[lang].aboutMeTitle;
    document.querySelector('.about-me p2').textContent = translations[lang].aboutMeText;
    document.querySelector('#my-devices h1').textContent = translations[lang].myDevicesTitle;
    document.querySelectorAll('.devices-box h2')[0].textContent = translations[lang].pcCharTitle;
    document.querySelectorAll('.devices-box h2')[1].textContent = translations[lang].devicesTitle;
    document.querySelector('p3').textContent = translations[lang].hoverText;
    document.querySelector('#projects h1').textContent = translations[lang].projectsTitle;
    document.querySelector('.box-projects p2').textContent = translations[lang].comingSoon;
    document.querySelector('#contact h1').textContent = translations[lang].contactTitle;
    document.querySelector('.online').textContent = translations[lang].onlineText;
    document.getElementById('langBtn').textContent = translations[lang].languageBtn;
  }

  // Переключение языка
  document.querySelectorAll('#langMenu a').forEach(link => {
    link.addEventListener('click', function(e){
      e.preventDefault();
      const lang = this.getAttribute('data-lang');
      setLanguage(lang);
      // Обновляем подсказку для тач-устройств после смены языка
      updateHoverHint(lang);
      langMenu.classList.remove('menu-active');
    });
  });

  setLanguage('en');

  // ===== Мобильное меню =====
  const menuToggle = document.getElementById('menuToggle');
  const topPanel = document.querySelector('.top-panel');
  const primaryNav = document.getElementById('primaryNav');

  if (menuToggle && topPanel && primaryNav) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = topPanel.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', () => {
      if (topPanel.classList.contains('open')) {
        topPanel.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    primaryNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (topPanel.classList.contains('open')) {
          topPanel.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // ===== Подсказка для тач: меняем "Hover" на "Swipe" =====
  function updateHoverHint(currentLang) {
    const hint = document.querySelector('p3');
    if (!hint) return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) {
      hint.textContent = currentLang === 'ru' ? 'Листай изображения' : 'Swipe the images';
    }
  }

  updateHoverHint('en');
});
