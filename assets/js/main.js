/* ==========================================================================
   HOME STUDIO — Interactive Studio Engine
   Hero Slider · Modals · Portfolio Filter & Lightbox · Consultation Flow
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Curated Data Registry (Services & Portfolio Showcase)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = {
    'interior-design': {
      index: '01 · SIGNATURE DISCIPLINE',
      title: 'Interior Design',
      tagline: 'Spaces thoughtfully designed around your lifestyle.',
      image: 'assets/images/services/service-interior-design.jpg',
      description:
        'From initial architectural concept to final tactile styling, we orchestrate cohesive living environments that balance proportion, natural light, and timeless materiality. Every room is composed to feel effortless, deeply personal, and enduring.',
      deliverables: [
        'Comprehensive spatial vision, mood boards & material direction',
        'Architectural lighting, ceiling & surface finish specifications',
        'Curated furniture, textiles, stone & joinery sourcing',
        'End-to-end execution supervision through handover'
      ]
    },
    'space-planning': {
      index: '02 · ARCHITECTURAL FLOW',
      title: 'Space Planning',
      tagline: 'Making every corner count.',
      image: 'assets/images/services/service-space-planning.jpg',
      description:
        'Great interiors begin with intelligent architecture. We study movement, sightlines, acoustics, and daylight to unlock the full potential of your floor plan—transforming awkward layouts into harmonious, purposeful sanctuaries.',
      deliverables: [
        'Detailed 2D/3D spatial layouts & circulation zoning',
        'Sightline optimization & focal-point choreography',
        'Built-in storage integration without visual clutter',
        'Ergonomic furniture placement & scale calibration'
      ]
    },
    'home-styling': {
      index: '03 · EDITORIAL FINISHING',
      title: 'Home Styling',
      tagline: 'The little details that make a big difference.',
      image: 'assets/images/services/service-home-styling.jpg',
      description:
        'It is the layered finishing touches that elevate a well-built room into a space with soul. We curate textiles, sculptural objects, art compositions, and atmospheric lighting so every vignette tells a quiet, refined story.',
      deliverables: [
        'Room-by-room soft furnishing & drapery curation',
        'Art placement, gallery walls & sculptural focal points',
        'Tabletop, shelving & console editorial styling',
        'Seasonal refresh concepts & sensory atmosphere layering'
      ]
    },
    'custom-furniture': {
      index: '04 · BESPOKE CRAFT',
      title: 'Custom Furniture',
      tagline: 'Pieces made to complement your space.',
      image: 'assets/images/services/service-custom-furniture.jpg',
      description:
        'When off-the-shelf pieces fall short in proportion or character, we design bespoke furniture crafted specifically for your architecture—pairing smoked timber, honed stone, brushed brass, and supple upholstery.',
      deliverables: [
        'Tailored silhouettes scaled precisely to your room',
        'Artisan woodworking, stone carving & metalwork details',
        'Exclusive fabric, leather & veneer finish selections',
        'Heirloom-grade joinery built to stand the test of time'
      ]
    },
    'decor-accessories': {
      index: '05 · CURATED OBJECTS',
      title: 'Décor & Accessories',
      tagline: 'Adding character through carefully chosen details.',
      image: 'assets/images/services/service-decor-accessories.jpg',
      description:
        'Every object in your home should earn its place. We source artisanal ceramics, alabaster luminaires, hand-knotted rugs, and sculptural accents that bring warmth, patina, and unmistakable individuality.',
      deliverables: [
        'Bespoke sourcing of artisanal ceramics, glass & stone',
        'Statement lighting, mirrors & gilded hardware accents',
        'Handcrafted rugs & tactile woven accent throws',
        'On-site installation & balanced visual composition'
      ]
    },
    'design-consultation': {
      index: '06 · CREATIVE GUIDANCE',
      title: 'Design Consultation',
      tagline: 'Expert ideas to bring your vision together.',
      image: 'assets/images/services/service-design-consultation.jpg',
      description:
        'Whether you are planning a full residence transformation or refining a single pivotal space, our one-on-one consultations deliver clear creative direction, actionable layout insights, and confident material pairing.',
      deliverables: [
        'Private studio or on-site walkthrough & creative audit',
        'Color palette, material & lighting strategy roadmap',
        'Layout improvement recommendations & priority plan',
        'Curated concept direction ready for execution'
      ]
    }
  };

  const PROJECTS_DATA = [
    {
      id: 'penthouse',
      category: 'living',
      categoryLabel: 'Living & Lounges',
      title: 'The Obsidian Living Residence',
      location: 'Luxury Residence · Full Interior Design',
      image: 'assets/images/portfolio/project-penthouse.jpg',
      description:
        'A serene twilight living sanctuary framed by tall fluted smoked walnut paneling with brass inlays, a monolithic matte stone hearth, low charcoal velvet modular seating, and a sculptural honed travertine coffee table.',
      materials: ['Fluted Walnut', 'Charcoal Velvet', 'Honed Travertine', 'Warm Cove LED']
    },
    {
      id: 'dining-atelier',
      category: 'suites',
      categoryLabel: 'Dining & Suites',
      title: 'Nero Marquina Dining Atelier',
      location: 'Private Residence · Dining & Lighting Design',
      image: 'assets/images/portfolio/project-dining-atelier.jpg',
      description:
        'Anchored by a dramatic black-and-gold veined Nero Marquina marble dining table and a suspended brushed-brass linear chandelier, surrounded by hand-troweled dark Venetian plaster and sculptural upholstered oak chairs.',
      materials: ['Nero Marquina Marble', 'Brushed Brass', 'Venetian Plaster', 'Smoked Oak']
    },
    {
      id: 'master-suite',
      category: 'suites',
      categoryLabel: 'Dining & Suites',
      title: 'The Aurelia Master Sanctuary',
      location: 'Master Suite · Bespoke Architecture',
      image: 'assets/images/portfolio/project-master-suite.jpg',
      description:
        'A restful five-star bedroom retreat defined by a floor-to-ceiling fluted dark oak headboard wall, indirect champagne-gold cove illumination, layered natural linen bedding, and slender brushed brass pendant luminaires.',
      materials: ['Fluted Dark Oak', 'Champagne Cove Light', 'Natural Linen', 'Antique Brass']
    },
    {
      id: 'hearth-salon',
      category: 'living',
      categoryLabel: 'Living & Lounges',
      title: 'The Coffered Hearth Salon',
      location: 'Estate Drawing Room · Interior Architecture',
      image: 'assets/images/portfolio/project-hearth-salon.jpg',
      description:
        'Rich coffered walnut ceilings and a monolithic dark stone fireplace anchor an intimate conversation salon with curved charcoal upholstery, warm bouclé armchairs, and architectural antique brass wall sconces.',
      materials: ['Coffered Walnut', 'Dark Limestone', 'Warm Bouclé', 'Brass Sconces']
    },
    {
      id: 'gallery-stair',
      category: 'architecture',
      categoryLabel: 'Architecture & Styling',
      title: 'The Archway Gallery & Stair',
      location: 'Duplex Residence · Space Planning',
      image: 'assets/images/portfolio/project-gallery-stair.jpg',
      description:
        'Sculpted dark Venetian plaster archways frame a floating smoked-oak staircase with slender brushed-brass balustrades above honed travertine flooring inlaid with veined dark marble borders.',
      materials: ['Floating Smoked Oak', 'Brushed Brass', 'Travertine Inlay', 'Plaster Arches']
    },
    {
      id: 'archway-retreat',
      category: 'architecture',
      categoryLabel: 'Architecture & Styling',
      title: 'Candlelit Archway Retreat',
      location: 'Private Salon · Home Styling & Atmosphere',
      image: 'assets/images/portfolio/project-archway-retreat.jpg',
      description:
        'An atmospheric evening corner uniting a sculpted dark plaster archway, warm candlelit salon beyond, herringbone timber flooring, cream bouclé seating, honed travertine pedestal, and brushed antique gold floor lighting.',
      materials: ['Venetian Plaster', 'Cream Bouclé', 'Travertine Stone', 'Brushed Gold']
    }
  ];

  /* ------------------------------------------------------------------------
     1. Preloader
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  function dismissPreloader() {
    if (!preloader) return;
    preloader.classList.add('is-hidden');
  }
  window.addEventListener('load', function () {
    setTimeout(dismissPreloader, 350);
  });
  setTimeout(dismissPreloader, 1400);

  /* ------------------------------------------------------------------------
     2. Sticky Header, Back-To-Top & ScrollSpy
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', y > 48);
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 520);
    }

    // Active section highlight
    let currentId = 'home';
    sections.forEach(function (sec) {
      const top = sec.offsetTop - 160;
      if (y >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-section') === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. Off-Canvas Studio & Mobile Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('studioDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const openDrawerBtns = document.querySelectorAll('[data-open-drawer]');
  const closeDrawerBtns = document.querySelectorAll('[data-close-drawer]');

  function openDrawer() {
    if (!drawer || !drawerOverlay) return;
    drawer.classList.add('is-open');
    drawerOverlay.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    if (!drawer || !drawerOverlay) return;
    drawer.classList.remove('is-open');
    drawerOverlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  openDrawerBtns.forEach(function (btn) {
    btn.addEventListener('click', openDrawer);
  });

  closeDrawerBtns.forEach(function (btn) {
    btn.addEventListener('click', closeDrawer);
  });

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeDrawer);
  }

  document.querySelectorAll('.drawer-nav a').forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  /* ------------------------------------------------------------------------
     4. Hero Editorial Slider
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroCopies = document.querySelectorAll('.hero-slide-copy');
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  const heroEl = document.getElementById('home');

  let currentSlide = 0;
  let sliderTimer = null;
  const SLIDE_INTERVAL = 6500;

  function goToSlide(index) {
    if (!heroSlides.length) return;
    currentSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach(function (slide, idx) {
      slide.classList.toggle('is-active', idx === currentSlide);
    });

    heroCopies.forEach(function (copy, idx) {
      copy.classList.toggle('is-active', idx === currentSlide);
    });

    heroDots.forEach(function (dot, idx) {
      dot.classList.remove('is-active');
      if (idx === currentSlide) {
        // Trigger reflow so progress bar restarts cleanly
        void dot.offsetWidth;
        dot.classList.add('is-active');
      }
    });
  }

  function startSlider() {
    stopSlider();
    sliderTimer = setInterval(function () {
      goToSlide(currentSlide + 1);
    }, SLIDE_INTERVAL);
  }

  function stopSlider() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (heroPrev) {
    heroPrev.addEventListener('click', function () {
      goToSlide(currentSlide - 1);
      startSlider();
    });
  }

  if (heroNext) {
    heroNext.addEventListener('click', function () {
      goToSlide(currentSlide + 1);
      startSlider();
    });
  }

  heroDots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () {
      goToSlide(idx);
      startSlider();
    });
  });

  if (heroEl) {
    heroEl.addEventListener('mouseenter', stopSlider);
    heroEl.addEventListener('mouseleave', startSlider);
  }

  startSlider();

  /* ------------------------------------------------------------------------
     5. Interactive Service Detail Modal
     ------------------------------------------------------------------------ */
  const serviceModal = document.getElementById('serviceModal');
  const serviceModalImg = document.getElementById('serviceModalImg');
  const serviceModalIndex = document.getElementById('serviceModalIndex');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalDesc = document.getElementById('serviceModalDesc');
  const serviceModalList = document.getElementById('serviceModalList');
  const serviceModalInquire = document.getElementById('serviceModalInquire');
  let activeServiceTitle = '';

  function openServiceModal(key) {
    const data = SERVICES_DATA[key];
    if (!data || !serviceModal) return;

    activeServiceTitle = data.title;
    serviceModalImg.src = data.image;
    serviceModalImg.alt = data.title + ' — Home Studio';
    serviceModalIndex.textContent = data.index;
    serviceModalTitle.textContent = data.title;
    serviceModalDesc.textContent = data.description;
    serviceModalList.innerHTML = data.deliverables
      .map(function (item) {
        return '<li>' + item + '</li>';
      })
      .join('');

    serviceModal.classList.add('is-open');
    serviceModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.remove('is-open');
    serviceModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-service-key]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      if (trigger.tagName === 'A') e.preventDefault();
      openServiceModal(trigger.getAttribute('data-service-key'));
    });
  });

  document.querySelectorAll('[data-close-service-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeServiceModal);
  });

  if (serviceModal) {
    serviceModal.addEventListener('click', function (e) {
      if (e.target === serviceModal) closeServiceModal();
    });
  }

  if (serviceModalInquire) {
    serviceModalInquire.addEventListener('click', function () {
      const select = document.getElementById('serviceSelect');
      if (select && activeServiceTitle) {
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].value === activeServiceTitle) {
            select.selectedIndex = i;
            break;
          }
        }
      }
      closeServiceModal();
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Filterable Project Showcase & Architectural Lightbox
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
      });

      projectCards.forEach(function (card) {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Lightbox Modal
  const projectModal = document.getElementById('projectModal');
  const projectModalImg = document.getElementById('projectModalImg');
  const projectModalCat = document.getElementById('projectModalCat');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalLoc = document.getElementById('projectModalLoc');
  const projectModalDesc = document.getElementById('projectModalDesc');
  const projectModalTags = document.getElementById('projectModalTags');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const projectModalInquire = document.getElementById('projectModalInquire');
  let activeProjectIndex = 0;

  function renderProjectModal(index) {
    activeProjectIndex = (index + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    const item = PROJECTS_DATA[activeProjectIndex];
    if (!item || !projectModal) return;

    projectModalImg.src = item.image;
    projectModalImg.alt = item.title + ' — Home Studio';
    projectModalCat.textContent = item.categoryLabel;
    projectModalTitle.textContent = item.title;
    projectModalLoc.textContent = item.location;
    projectModalDesc.textContent = item.description;
    projectModalTags.innerHTML = item.materials
      .map(function (m) {
        return '<span class="modal-tag">' + m + '</span>';
      })
      .join('');
  }

  function openProjectModal(index) {
    renderProjectModal(index);
    if (!projectModal) return;
    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  projectCards.forEach(function (card) {
    card.addEventListener('click', function () {
      const idx = parseInt(card.getAttribute('data-project-index'), 10) || 0;
      openProjectModal(idx);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = parseInt(card.getAttribute('data-project-index'), 10) || 0;
        openProjectModal(idx);
      }
    });
  });

  document.querySelectorAll('[data-close-project-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeProjectModal);
  });

  if (projectModal) {
    projectModal.addEventListener('click', function (e) {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      renderProjectModal(activeProjectIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      renderProjectModal(activeProjectIndex + 1);
    });
  }

  if (projectModalInquire) {
    projectModalInquire.addEventListener('click', function () {
      const item = PROJECTS_DATA[activeProjectIndex];
      const msgField = document.getElementById('projectVision');
      if (msgField && item) {
        msgField.value =
          'Hello Home Studio, I am inspired by "' +
          item.title +
          '" and would love to discuss a bespoke design for my space.';
      }
      closeProjectModal();
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Keyboard Accessibility (Escape & Arrow Navigation)
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrawer();
      closeServiceModal();
      closeProjectModal();
    }
    if (projectModal && projectModal.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') renderProjectModal(activeProjectIndex - 1);
      if (e.key === 'ArrowRight') renderProjectModal(activeProjectIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     8. Consultation Form & Newsletter Interaction
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('consultationForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessText = document.getElementById('formSuccessText');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameVal = (document.getElementById('clientName').value || '').trim();
      const serviceVal = document.getElementById('serviceSelect').value || 'Interior Design';

      if (formSuccess && formSuccessText) {
        formSuccessText.textContent =
          'Thank you, ' +
          (nameVal || 'Guest') +
          '. Our design concierge has received your inquiry regarding ' +
          serviceVal +
          ' and will connect with you shortly to arrange your private consultation.';
        formSuccess.classList.add('is-visible');
      }
      contactForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        if (newsletterMsg) {
          newsletterMsg.textContent =
            'Welcome to the Home Studio journal — seasonal inspirations and studio notes are on their way.';
          newsletterMsg.classList.add('is-visible');
        }
        newsletterForm.reset();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
