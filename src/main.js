import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Splide } from '@splidejs/splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import '@splidejs/splide/css/core';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './styles.css';

const heroImages = ['/images/hero/hero1.webp', '/images/hero/hero2.webp', '/images/hero/hero3.webp'];
const discordInviteUrl = 'https://discord.gg/N4MhNyZ4ba';
const siteUrl = 'https://glavtc.com';
const siteOgImage = `${siteUrl}/images/branding/og-image.png`;
let currentHeroSlide = 0;
let heroSliderInterval = null;
let teamSplide = null;
let navbarScrollHandler = null;
let galleryLightbox = null;

const translations = {
  tr: {
    metaTitle: 'GLA Logistics',
    metaDescription: "GLA Logistics topluluğunu keşfedin. Düzenli konvoylar, yönetim ekibi, galeri ve Discord başvuru bağlantısı tek yerde.",
    ui: {
      toggleNav: 'Menüyü aç/kapat',
      languageSwitch: 'Dil seçimi'
    },
    nav: {
      about: 'Hakkımızda',
      team: 'Ekibimiz',
      gallery: 'Galeri',
      contact: 'İletişim',
      discord: 'Discord'
    },
    hero: {
      badge: 'GLA LOGISTICS',
      title: 'GLA LOGISTICS',
      lead: 'Düzenli etkinlikler, temiz ekip yapısı ve aktif topluluk ruhu.',
      primaryCta: 'Başvuru / Discord',
      secondaryCta: 'Hakkımızda'
    },
    about: {
      label: 'Hakkımızda',
      title: 'GLA Logistics, birlikte keyifli zaman geçirmek isteyen sürücülerin buluşma noktası.',
      cards: [
        {
          icon: 'bi-people-fill',
          title: 'Topluluk',
          text: 'Saygılı iletişim, düzenli ortam ve aktif yönetim anlayışıyla ilerleyen bir ekip yapısı.'
        },
        {
          icon: 'bi-calendar-event-fill',
          title: 'Etkinlik',
          text: 'Düzenli konvoylar, topluluk sürüşleri ve katılımı kolaylaştıran net etkinlik akışı.'
        },
        {
          icon: 'bi-images',
          title: 'Galeri',
          text: 'Topluluğun atmosferini, etkinliklerini ve ekip ruhunu gösteren seçili görüntüler.'
        }
      ]
    },
    team: {
      label: 'Yönetim Ekibimiz',
      title: 'Topluluğun merkezindeki ekip.',
      members: [
        {
          initials: 'RL',
          name: 'Rotasız Leader',
          avatar: '/images/team/rotasizleader.webp',
          profileUrl: 'https://truckersmp.com/user/5003455',
          roles: ['Owner of GLA Logistics']
        },
        {
          initials: 'IK',
          name: 'Ivan Kalasov',
          avatar: '/images/team/ivan_kalasov.webp',
          profileUrl: 'https://truckersmp.com/user/3699844',
          roles: ['Event Manager']
        },
        {
          initials: 'CB',
          name: 'Crawlbucky',
          avatar: '/images/team/crawlbucky.webp',
          profileUrl: 'https://truckersmp.com/user/1426428',
          roles: ['Human Resources']
        },
        {
          initials: 'HC',
          name: 'Hackcard',
          avatar: '/images/team/hackcard.webp',
          profileUrl: 'https://truckersmp.com/user/2922127',
          roles: ['Human Resources']
        },
        {
          initials: 'DF',
          name: 'DrFarid',
          avatar: '/images/team/drfarid.webp',
          profileUrl: 'https://truckersmp.com/user/3133991',
          roles: ['Media Team']
        }
      ]
    },
    gallery: {
      label: 'Galeri',
      title: 'Topluluktan seçili kareler.',
      text: 'Konvoylardan, ekip buluşmalarından ve topluluk anlarından öne çıkan görüntüler burada yer alır.',
      cta: 'Bize Katıl',
      items: [
        {
          title: 'Topluluktan kare',
          text: 'GLA Logistics konvoy atmosferini yansıtan seçili görüntü.',
          image: '/images/gallery/galeri1.webp',
          width: 5760,
          height: 3600
        },
        {
          title: 'Yoldan görünüm',
          text: 'Sürüşten yakalanan temiz ve güçlü bir kare.',
          image: '/images/gallery/galeri2.webp',
          width: 5760,
          height: 3600
        }
      ]
    },
    apply: {
      label: 'Başvuru',
      title: "GLA Logistics'e katılmak istiyorsan, ilk durak Discord.",
      text: 'Başvuru tarafı sade ve doğrudan ilerlemeli. Önce toplulukla tanış, sonra gerekli yönlendirmeleri tek yerden gör.',
      primaryCta: 'Discord Bilgisi',
      secondaryCta: 'Bizi Tanı',
      panelTitle: 'Gereksinimler',
      panelItems: [
        '16 yaş ve üzeri olmak',
        'Konvoylara katılım sağlamak',
        'Saygılı davranış sergilemek',
        'TMP profil fotoğrafına sahip olmak',
        'Aktif ban sınırının 3 olması'
      ]
    },
    footer: {
      community: 'TruckersMP topluluğu',
      text: 'Düzenli etkinlikleri, ekip uyumunu ve topluluk ruhunu ön planda tutan sürüş topluluğu.',
      quickMenu: 'Hızlı Menü',
      contact: 'İletişim',
      discordLabel: 'Discord topluluk alanı',
      privacyPolicy: 'Gizlilik Politikası'
    }
  },
  en: {
    metaTitle: 'GLA Logistics',
    metaDescription: 'Explore the GLA Logistics community. Regular convoys, management team, gallery, and Discord application access in one place.',
    ui: {
      toggleNav: 'Toggle navigation',
      languageSwitch: 'Language switch'
    },
    nav: {
      about: 'About',
      team: 'Team',
      gallery: 'Gallery',
      contact: 'Contact',
      discord: 'Discord'
    },
    hero: {
      badge: 'GLA LOGISTICS',
      title: 'GLA LOGISTICS',
      lead: 'Regular convoys, a clean team structure, and an active community spirit.',
      primaryCta: 'Apply / Discord',
      secondaryCta: 'About'
    },
    about: {
      label: 'About',
      title: 'GLA Logistics is a meeting point for drivers who want to enjoy the road together.',
      cards: [
        {
          icon: 'bi-people-fill',
          title: 'Community',
          text: 'A team structure built on respectful communication, an organized environment, and active leadership.'
        },
        {
          icon: 'bi-calendar-event-fill',
          title: 'Events',
          text: 'Regular convoys, community drives, and a clear event flow that makes participation easy.'
        },
        {
          icon: 'bi-images',
          title: 'Gallery',
          text: 'Selected visuals that reflect the atmosphere, events, and team spirit of the community.'
        }
      ]
    },
    team: {
      label: 'Management Team',
      title: 'The people at the center of the community.',
      members: [
        {
          initials: 'RL',
          name: 'Rotasız Leader',
          avatar: '/images/team/rotasizleader.webp',
          profileUrl: 'https://truckersmp.com/user/5003455',
          roles: ['Owner']
        },
        {
          initials: 'IK',
          name: 'Ivan Kalasov',
          avatar: '/images/team/ivan_kalasov.webp',
          profileUrl: 'https://truckersmp.com/user/3699844',
          roles: ['Event Manager']
        },
        {
          initials: 'CB',
          name: 'Crawlbucky',
          avatar: '/images/team/crawlbucky.webp',
          profileUrl: 'https://truckersmp.com/user/1426428',
          roles: ['Human Resources']
        },
        {
          initials: 'HC',
          name: 'Hackcard',
          avatar: '/images/team/hackcard.webp',
          profileUrl: 'https://truckersmp.com/user/2922127',
          roles: ['Human Resources']
        },
        {
          initials: 'DF',
          name: 'DrFarid',
          avatar: '/images/team/drfarid.webp',
          profileUrl: 'https://truckersmp.com/user/3133991',
          roles: ['Media Team']
        }
      ]
    },
    gallery: {
      label: 'Gallery',
      title: 'Selected moments from the community.',
      text: 'A curated look at convoys, team moments, and visuals that reflect the GLA atmosphere.',
      cta: 'Join Us',
      items: [
        {
          title: 'Community frame',
          text: 'A selected visual reflecting the GLA Logistics convoy atmosphere.',
          image: '/images/gallery/galeri1.webp',
          width: 5760,
          height: 3600
        },
        {
          title: 'On-the-road view',
          text: 'A clean and striking frame captured during the drive.',
          image: '/images/gallery/galeri2.webp',
          width: 5760,
          height: 3600
        }
      ]
    },
    apply: {
      label: 'Application',
      title: 'If you want to join GLA Logistics, Discord is the first stop.',
      text: 'The application side should feel simple and direct. First meet the community, then see the guidance in one clear place.',
      primaryCta: 'Discord Info',
      secondaryCta: 'Get to Know Us',
      panelTitle: 'Requirements',
      panelItems: [
        '16+ years old',
        'Convoy participation',
        'Respectful behaviour',
        'TMP profile picture',
        'Active ban limit is 3'
      ]
    },
    footer: {
      community: 'TruckersMP community',
      text: 'A driving community focused on regular events, team harmony, and a strong sense of togetherness.',
      quickMenu: 'Quick Menu',
      contact: 'Contact',
      discordLabel: 'Discord community space',
      privacyPolicy: 'Privacy Policy'
    }
  }
};

const defaultLanguage = localStorage.getItem('gla-language') || 'tr';

function renderLanguageSwitch(language) {
  const t = translations[language] || translations.tr;

  return `
    <div class="language-switch" role="group" aria-label="${t.ui.languageSwitch}">
      <button class="language-switch-btn ${language === 'tr' ? 'is-active' : ''}" type="button" data-lang="tr">TR</button>
      <button class="language-switch-btn ${language === 'en' ? 'is-active' : ''}" type="button" data-lang="en">EN</button>
    </div>
  `;
}

function renderHeroSlides() {
  return heroImages
    .map(
      (image, index) => `
        <div
          class="hero-slide ${index === currentHeroSlide ? 'is-active' : ''}"
          data-hero-slide="${index}"
          style="background-image: url('${image}')"
        ></div>
      `
    )
    .join('');
}

function syncHeroVisualState(index) {
  const shell = document.querySelector('.hero-shell');
  if (!shell) {
    return;
  }

  shell.dataset.slide = String(index);
  shell.dataset.shift = index % 2 === 0 ? 'left' : 'right';

  document.querySelectorAll('[data-hero-slide]').forEach((slide) => {
    slide.classList.toggle('is-active', Number(slide.getAttribute('data-hero-slide')) === index);
  });
}

function startHeroSlider() {
  if (heroSliderInterval) {
    window.clearInterval(heroSliderInterval);
  }

  syncHeroVisualState(currentHeroSlide);

  heroSliderInterval = window.setInterval(() => {
    currentHeroSlide = (currentHeroSlide + 1) % heroImages.length;
    syncHeroVisualState(currentHeroSlide);
  }, 6500);
}

function bindStickyNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) {
    return;
  }

  if (navbarScrollHandler) {
    window.removeEventListener('scroll', navbarScrollHandler);
  }

  navbarScrollHandler = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  navbarScrollHandler();
  window.addEventListener('scroll', navbarScrollHandler, { passive: true });
}

function initTeamMarquee() {
  const root = document.querySelector('.team-splide');
  if (!root) {
    return;
  }

  if (teamSplide) {
    teamSplide.destroy(true);
    teamSplide = null;
  }

  teamSplide = new Splide(root, {
    type: 'loop',
    drag: 'free',
    arrows: false,
    pagination: false,
    autoWidth: true,
    gap: '1rem',
    focus: 0,
    clones: 6,
    wheel: false,
    autoScroll: {
      speed: 0.7,
      autoStart: true,
      pauseOnHover: true,
      pauseOnFocus: true,
    },
    breakpoints: {
      992: {
        gap: '0.875rem',
        autoScroll: {
          speed: 0.55,
          autoStart: true,
          pauseOnHover: true,
          pauseOnFocus: true,
        },
      },
      576: {
        gap: '0.75rem',
        autoScroll: {
          speed: 0.45,
          autoStart: true,
          pauseOnHover: true,
          pauseOnFocus: true,
        },
      },
    },
  });

  teamSplide.mount({ AutoScroll });
}

function initGalleryLightbox() {
  if (galleryLightbox) {
    galleryLightbox.destroy();
    galleryLightbox = null;
  }

  const gallery = document.querySelector('#gallery-slider');
  if (!gallery) {
    return;
  }

  galleryLightbox = new PhotoSwipeLightbox({
    gallery: '#gallery-slider',
    children: 'a.gallery-item',
    showHideAnimationType: 'zoom',
    bgOpacity: 0.92,
    pswpModule: () => import('photoswipe'),
  });

  galleryLightbox.init();
}

function updateMetaTags(language, t) {
  document.documentElement.lang = language;
  document.title = t.metaTitle;

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute('content', t.metaDescription);
  }

  const locale = language === 'tr' ? 'tr_TR' : 'en_US';
  const metaMap = {
    'meta[property="og:title"]': t.metaTitle,
    'meta[property="og:description"]': t.metaDescription,
    'meta[property="og:url"]': siteUrl,
    'meta[property="og:image"]': siteOgImage,
    'meta[property="og:locale"]': locale,
    'meta[name="twitter:title"]': t.metaTitle,
    'meta[name="twitter:description"]': t.metaDescription,
    'meta[name="twitter:image"]': siteOgImage,
  };

  Object.entries(metaMap).forEach(([selector, value]) => {
    const element = document.querySelector(selector);
    if (element) {
      element.setAttribute('content', value);
    }
  });
}

function renderApp(language) {
  const t = translations[language] || translations.tr;

  updateMetaTags(language, t);

  document.querySelector('#app').innerHTML = `
    <header class="hero-shell text-white" data-slide="${currentHeroSlide}" data-shift="${currentHeroSlide % 2 === 0 ? 'left' : 'right'}">
      <div class="hero-media" aria-hidden="true">
        ${renderHeroSlides()}
        <div class="hero-media-shade"></div>
        <div class="hero-geometry hero-geometry-a"></div>
        <div class="hero-geometry hero-geometry-b"></div>
        <div class="hero-geometry hero-geometry-c"></div>
      </div>
      <nav class="navbar navbar-expand-lg navbar-dark py-3 border-bottom border-light border-opacity-10">
        <div class="container position-relative">
          <a class="navbar-brand d-flex align-items-center gap-3" href="/">
            <img class="brand-logo" src="/images/branding/logo-512.png" alt="GLA Logistics logosu" />
            <span class="fw-semibold brand-name">GLA Logistics</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="${t.ui.toggleNav}">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNav">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li class="nav-item"><a class="nav-link" href="#about">${t.nav.about}</a></li>
              <li class="nav-item"><a class="nav-link" href="#team">${t.nav.team}</a></li>
              <li class="nav-item"><a class="nav-link" href="#gallery">${t.nav.gallery}</a></li>
              <li class="nav-item"><a class="nav-link" href="#contact">${t.nav.contact}</a></li>
              <li class="nav-item mt-3 mt-lg-0 ms-lg-2">
                ${renderLanguageSwitch(language)}
              </li>
              <li class="nav-item ms-lg-2 mt-3 mt-lg-0">
                <a class="btn btn-gla-primary rounded-pill px-4 fw-semibold" href="${discordInviteUrl}" target="_blank" rel="noreferrer">${t.nav.discord}</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <section class="hero-stage">
        <div class="container position-relative">
          <div class="hero-stage-inner" data-aos="fade-up" data-aos-duration="900">
            <span class="badge gla-soft-badge rounded-pill px-3 py-2 mb-3">${t.hero.badge}</span>
            <h1 class="hero-title fw-bold lh-1 mb-3">${t.hero.title}</h1>
            <p class="hero-lead text-white-50 mb-4">
              ${t.hero.lead}
            </p>
            <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <a class="btn btn-gla-primary btn-lg rounded-pill px-4 fw-semibold" href="${discordInviteUrl}" target="_blank" rel="noreferrer">${t.hero.primaryCta}</a>
              <a class="btn btn-gla-ghost btn-lg rounded-pill px-4" href="#about">${t.hero.secondaryCta}</a>
            </div>
          </div>
        </div>
      </section>
    </header>

    <main>
      <section id="about" class="py-5 py-xl-6">
        <div class="container">
          <div class="section-head row g-3 align-items-end mb-4">
            <div class="col-lg-10 col-xl-9" data-aos="fade-up" data-aos-duration="700">
              <span class="section-label">${t.about.label}</span>
              <h2 class="section-title fw-bold mb-2">${t.about.title}</h2>
            </div>
          </div>
          <div class="row g-3">
            ${t.about.cards
              .map(
                (item, index) => `
                  <div class="col-md-4">
                    <div class="card h-100 border-0 pillar-card" data-aos="fade-up" data-aos-delay="${index * 80}" data-aos-duration="750">
                      <div class="card-body p-4">
                        <div class="icon-pill mb-3"><i class="bi ${item.icon}"></i></div>
                        <h3 class="content-title mb-2">${item.title}</h3>
                        <p class="text-secondary mb-0">${item.text}</p>
                      </div>
                    </div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section id="team" class="py-5 py-xl-6 section-deep text-white">
        <div class="container">
          <div class="section-head text-center management-head mx-auto mb-5" data-aos="fade-up" data-aos-duration="750">
            <span class="section-label section-label-light">${t.team.label}</span>
            <h2 class="section-title text-white fw-bold mb-2">${t.team.title}</h2>
            <div class="section-accent-line mx-auto"></div>
          </div>
        </div>
        <div class="team-marquee-shell" data-aos="fade-up" data-aos-duration="850">
          <div class="splide team-splide" aria-label="${t.team.label}">
            <div class="splide__track">
              <ul class="splide__list">
                ${t.team.members
                  .map(
                    (member) => `
                      <li class="splide__slide team-slide">
                        <a class="management-card management-card-link h-100 text-center text-decoration-none" href="${member.profileUrl}" target="_blank" rel="noreferrer">
                          <div class="card-body p-4 p-lg-4">
                            <div class="management-avatar-wrap mb-4">
                              <div class="management-avatar">
                                ${
                                  member.avatar
                                    ? `<img class="management-avatar-image" src="${member.avatar}" alt="${member.name}" loading="lazy" />`
                                    : member.initials
                                }
                              </div>
                            </div>
                            <h3 class="content-title management-name text-white mb-3">${member.name}</h3>
                            <div class="d-flex flex-wrap justify-content-center gap-2">
                              ${member.roles
                                .map((role) => `<span class="management-role-badge">${role}</span>`)
                                .join('')}
                            </div>
                          </div>
                        </a>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" class="gallery-section py-5">
        <div class="container">
          <div class="section-head row g-3 align-items-end mb-4">
            <div class="col-lg-7" data-aos="fade-up" data-aos-duration="700">
              <span class="section-label">${t.gallery.label}</span>
              <h2 class="section-title fw-bold mb-2">${t.gallery.title}</h2>
            </div>
            <div class="col-lg-5 text-lg-end" data-aos="fade-up" data-aos-delay="80" data-aos-duration="700">
              <p class="text-secondary mb-3 mb-lg-0 ms-lg-auto gallery-lead">
                ${t.gallery.text}
              </p>
            </div>
          </div>
          <div class="pt-4 text-center text-lg-start" data-aos="fade-up" data-aos-delay="140" data-aos-duration="700">
            <a class="btn btn-gla-outline rounded-pill px-4" href="${discordInviteUrl}" target="_blank" rel="noreferrer">${t.gallery.cta}</a>
          </div>
        </div>
        <div id="gallery-slider" class="container-fluid gallery-grid-shell pt-4" data-aos="fade-up" data-aos-duration="850">
          <div class="row g-4 justify-content-center">
            ${t.gallery.items
              .map(
                (item) => `
                  <div class="col-md-6 col-xl-4">
                    <a
                      class="gallery-item"
                      href="${item.image}"
                      data-pswp-width="${item.width}"
                      data-pswp-height="${item.height}"
                      aria-label="${item.title}"
                    >
                      <div class="gallery-media-wrap">
                        <img class="gallery-image" src="${item.image}" alt="${item.title}" loading="lazy" />
                        <div class="gallery-overlay">
                          <span class="gallery-zoom-indicator" aria-hidden="true">
                            <i class="bi bi-arrows-fullscreen"></i>
                          </span>
                        </div>
                      </div>
                    </a>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section id="apply" class="py-5 py-xl-6">
        <div class="container">
          <div class="card border-0 cta-card overflow-hidden">
            <div class="row g-0">
              <div class="col-lg-7">
                <div class="card-body p-4 p-lg-5 text-white">
                  <span class="section-label section-label-light">${t.apply.label}</span>
                  <h2 class="section-title text-white fw-bold mb-3">${t.apply.title}</h2>
                  <p class="text-white-50 mb-4">
                    ${t.apply.text}
                  </p>
                  <div class="d-flex flex-column flex-sm-row gap-3">
                    <a class="btn btn-gla-primary btn-lg rounded-pill px-4 fw-semibold" href="${discordInviteUrl}" target="_blank" rel="noreferrer">${t.apply.primaryCta}</a>
                    <a class="btn btn-gla-ghost btn-lg rounded-pill px-4" href="#about">${t.apply.secondaryCta}</a>
                  </div>
                </div>
              </div>
              <div class="col-lg-5">
                <div class="card-body p-4 p-lg-5 bg-light-subtle h-100 cta-side-panel">
                  <h3 class="content-title mb-3">${t.apply.panelTitle}</h3>
                  <ul class="list-group">
                    ${t.apply.panelItems.map((item) => `<li class="list-group-item">${item}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer id="contact" class="py-5 border-top">
      <div class="container">
        <div class="row g-4 g-lg-5">
          <div class="col-lg-4">
            <div class="d-flex align-items-center gap-3 mb-3">
              <img class="brand-logo brand-logo-footer" src="/images/branding/logo-512.png" alt="GLA Logistics logosu" />
              <div>
                <div class="fw-bold brand-name">GLA Logistics</div>
                <div class="text-secondary small">${t.footer.community}</div>
              </div>
            </div>
            <p class="text-secondary mb-0">
              ${t.footer.text}
            </p>
          </div>
          <div class="col-sm-6 col-lg-3">
            <h3 class="footer-title text-uppercase text-secondary mb-3">${t.footer.quickMenu}</h3>
            <div class="list-group list-group-flush footer-menu">
              <a class="list-group-item list-group-item-action px-0" href="#about">${t.nav.about}</a>
              <a class="list-group-item list-group-item-action px-0" href="#team">${t.nav.team}</a>
              <a class="list-group-item list-group-item-action px-0" href="#gallery">${t.nav.gallery}</a>
              <a class="list-group-item list-group-item-action px-0" href="/gizlilik-politikasi/">${t.footer.privacyPolicy}</a>
            </div>
          </div>
          <div class="col-sm-6 col-lg-5">
            <h3 class="footer-title text-uppercase text-secondary mb-3">${t.footer.contact}</h3>
            <div class="card border-0 bg-light-subtle">
              <div class="card-body">
                <div class="d-flex flex-column gap-2">
                  <a class="text-decoration-none" href="mailto:glalogisticsvtc@gmail.com">glalogisticsvtc@gmail.com</a>
                  <a class="text-decoration-none" href="${discordInviteUrl}" target="_blank" rel="noreferrer">${t.footer.discordLabel}</a>
                  <span class="text-secondary">glavtc.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `;

  AOS.init({
    duration: 800,
    once: true,
    offset: 40,
    easing: 'ease-out-cubic'
  });

  AOS.refreshHard();
  startHeroSlider();
  bindStickyNavbar();
  initTeamMarquee();
  initGalleryLightbox();

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextLanguage = button.getAttribute('data-lang');
      if (!nextLanguage || nextLanguage === language) {
        return;
      }

      localStorage.setItem('gla-language', nextLanguage);
      renderApp(nextLanguage);
    });
  });
}

renderApp(defaultLanguage);
