(() => {
  'use strict';

  const currentScriptSrc = document.currentScript ? document.currentScript.src : '';

  // 0. Graceful global asset error fallback (no broken image icons, zero CLS)
  const fallbackSvg = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" fill="none">' +
    '<rect width="120" height="80" fill="#f5f5f7"/>' +
    '<rect x="44" y="20" width="32" height="40" rx="4" stroke="#9ca3af" stroke-width="2"/>' +
    '<path d="M50 50l8-10 6 7 5-6 5 9" stroke="#d97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>'
  );

  window.addEventListener('error', (event) => {
    const target = event.target;
    if (!target || target === window) return;
    if (target.tagName === 'IMG' && !target.dataset.fallbackApplied) {
      target.dataset.fallbackApplied = '1';
      target.removeAttribute('srcset');
      const pic = target.parentElement;
      if (pic && pic.tagName === 'PICTURE') {
        pic.querySelectorAll('source').forEach((s) => s.remove());
      }
      target.classList.add('img-fallback');
      target.src = fallbackSvg;
    }
  }, true);

  // Support local file:// double-click preview & GitHub Pages subpath while keeping "./" clean
  if (window.location.protocol === 'file:') {
    document.querySelectorAll('a[href="/"], a[href="./"]').forEach((a) => {
      a.setAttribute('href', 'index.html');
    });
  } else if (window.location.hostname.endsWith('github.io')) {
    const repoBase = '/' + window.location.pathname.split('/').filter(Boolean)[0] + '/';
    document.querySelectorAll('a[href="/"], a[href="./"]').forEach((a) => {
      a.setAttribute('href', repoBase);
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  // 1. Navbar hairline + Back-to-top + Call-float + Hero Stage Scroll Scale & Photo Parallax
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top');
  const callFloat = document.querySelector('.call-float');
  const heroStage = document.querySelector('.hero-stage');
  const heroImg = document.querySelector('.hero-bg-img');
  const stepsGrid = document.querySelector('.steps-grid');
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      if (navbar) navbar.classList.toggle('scrolled', y > 18);
      if (backToTop) backToTop.classList.toggle('visible', y > 400);
      if (callFloat) callFloat.classList.toggle('visible', y > 260);

      if (heroStage && !prefersReducedMotion) {
        const progress = Math.min(Math.max(y / 650, 0), 1);
        const stageScale = 1 - progress * 0.04;
        heroStage.style.transform = `scale(${stageScale.toFixed(4)})`;
        if (heroImg) {
          heroImg.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0) scale(1.06)`;
        }
      }

      if (stepsGrid && !prefersReducedMotion) {
        const rect = stepsGrid.getBoundingClientRect();
        const pct = Math.min(Math.max((window.innerHeight - rect.top) / (rect.height + 200), 0.15), 1) * 100;
        stepsGrid.style.setProperty('--progress', `${pct.toFixed(0)}%`);
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // 2. Mobile Menu (<= 1023px) — Full-Screen Overlay, Focus Trap, Inert Main/Footer & Drawer Actions
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mainNav = document.querySelector('.mainnav');
  if (menuBtn && mainNav) {
    // Inject Phone & WhatsApp secondary actions below Contact Us inside mobile drawer
    if (!mainNav.querySelector('.nav-drawer-extra')) {
      const extraLi = document.createElement('li');
      extraLi.className = 'nav-drawer-extra';

      const telLink = document.createElement('a');
      telLink.href = 'tel:+919884443705';
      telLink.className = 'nav-drawer-secondary';
      telLink.textContent = '+91 98844 43705';

      const waLink = document.createElement('a');
      waLink.href = 'https://wa.me/919884443705';
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.className = 'nav-drawer-secondary';
      waLink.textContent = 'WhatsApp Us';

      extraLi.append(telLink, waLink);
      mainNav.appendChild(extraLi);
    }

    const bgRegions = document.querySelectorAll('main, footer, .call-float, .wa, .back-to-top');
    const setBgInert = (state) => {
      bgRegions.forEach((el) => {
        if (state) {
          el.setAttribute('aria-hidden', 'true');
          el.setAttribute('inert', '');
        } else {
          el.removeAttribute('aria-hidden');
          el.removeAttribute('inert');
        }
      });
    };

    const closeMenu = (restoreFocus = false) => {
      if (!mainNav.classList.contains('open')) return;
      mainNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-open');
      document.body.classList.remove('menu-open');
      setBgInert(false);
      if (restoreFocus) menuBtn.focus();
    };

    const openMenu = () => {
      mainNav.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-open');
      document.body.classList.add('menu-open');
      setBgInert(true);
      const firstLink = mainNav.querySelector('a');
      if (firstLink) setTimeout(() => firstLink.focus(), 60);
    };

    menuBtn.addEventListener('click', () => {
      if (mainNav.classList.contains('open')) closeMenu(true);
      else openMenu();
    });

    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu(false)));

    mainNav.addEventListener('click', (e) => {
      if (e.target === mainNav) closeMenu(true);
    });

    document.addEventListener('keydown', (e) => {
      if (!mainNav.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [menuBtn, ...Array.from(mainNav.querySelectorAll('a, button'))];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && mainNav.classList.contains('open')) {
        closeMenu(false);
      }
    });
  }

  // 3. Populate Floating Glass Chips inside 3D Hero Stage from DOM .trust-bar (Zero Text Duplication)
  const heroChipsHost = document.getElementById('hero-chips');
  const trustItems = document.querySelectorAll('.trust-bar .trust-item');
  if (heroChipsHost && trustItems.length && window.innerWidth >= 1024) {
    trustItems.forEach((item) => {
      const strong = item.querySelector('strong')?.textContent.trim();
      if (!strong) return;
      const chip = document.createElement('div');
      chip.className = 'hero-chip';
      const sEl = document.createElement('strong');
      sEl.textContent = strong;
      chip.appendChild(sEl);
      heroChipsHost.appendChild(chip);
    });
  }

  // 4. Scroll Reveal (.anim) with Stagger & Immediate Viewport Reveal
  const animEls = document.querySelectorAll('.anim');
  if (animEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      animEls.forEach((el) => el.classList.add('revealed'));
    } else {
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
      );
      animEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) {
          el.classList.add('revealed');
        } else {
          revealObs.observe(el);
        }
      });
    }
  }

  // 5. Stat Count-up (.stat-card .num & .trust-bar .trust-item strong)
  const statEls = document.querySelectorAll('.stat-card .num, .trust-bar .trust-item strong');
  if (statEls.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.textContent.trim();
          const match = raw.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
          if (!match || raw === '24/7' || raw.includes('Key')) return;
          const [, prefix, numStr, suffix] = match;
          const target = parseFloat(numStr);
          const isFloat = numStr.includes('.');
          const duration = 1000;
          const start = performance.now();

          function step(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent = `${prefix}${isFloat ? val.toFixed(1) : Math.round(val)}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = raw;
          }
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    statEls.forEach((el) => countObserver.observe(el));
  }

  // 6. CSS 3D Tilt on Cards (max 6 deg)
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.service-card, .project-card, .glass-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 7. Two-Row Counter-Scrolling Clients Logo Wall (Shared Component)
  const clientsWall = document.querySelector('.clients-wall');
  if (clientsWall && !prefersReducedMotion) {
    clientsWall.classList.add('is-marquee');
    const rowWraps = clientsWall.querySelectorAll('.clients-row-wrap');
    clientsWall.querySelectorAll('.clients-row').forEach((row) => {
      const clones = Array.from(row.children).map((li) => {
        const c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.setAttribute('tabindex', '-1');
        c.setAttribute('role', 'presentation');
        return c;
      });
      clones.forEach((c) => row.appendChild(c));
    });

    if ('IntersectionObserver' in window) {
      const wallObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              rowWraps.forEach((w) => w.classList.add('revealed'));
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      wallObs.observe(clientsWall);
    } else {
      rowWraps.forEach((w) => w.classList.add('revealed'));
    }
  }

  // 8. Apple-Style FAQ Accordion
  document.querySelectorAll('.faq-card').forEach((card, idx) => {
    const heading = card.querySelector('h3');
    if (!heading) return;
    if (idx === 0) card.classList.add('open');
    heading.setAttribute('tabindex', '0');
    heading.setAttribute('role', 'button');
    heading.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');

    const toggle = () => {
      const isOpen = card.classList.toggle('open');
      heading.setAttribute('aria-expanded', String(isOpen));
    };

    heading.addEventListener('click', toggle);
    heading.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  // 9. Project Category Filters (project.html)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        projectCards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          card.style.display = !filter || filter === 'all' || cat === filter ? '' : 'none';
        });
      });
    });
  }

  // 10. Project Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  if (lightbox && lightboxImg) {
    document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        lightboxImg.src = trigger.getAttribute('data-lightbox');
        lightboxImg.alt = trigger.getAttribute('data-alt') || 'STV Pile Foundation Project';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        if (lightboxClose) lightboxClose.focus();
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.removeAttribute('src');
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  // 11. Contact Form -> WhatsApp (validated, sanitized, capped lengths, no innerHTML)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const statusDiv = document.getElementById('formStatus');
    const nameEl = document.getElementById('name');
    const phoneEl = document.getElementById('phone');
    const emailEl = document.getElementById('email');
    const serviceEl = document.getElementById('service');
    const messageEl = document.getElementById('message');
    const fields = [nameEl, phoneEl, emailEl, serviceEl, messageEl].filter(Boolean);

    const setStatus = (msg, isError) => {
      if (!statusDiv) return;
      statusDiv.classList.remove('is-success', 'is-error');
      statusDiv.classList.add(isError ? 'is-error' : 'is-success');
      statusDiv.setAttribute('role', isError ? 'alert' : 'status');
      statusDiv.textContent = msg;
    };

    fields.forEach((f) => {
      f.addEventListener('input', () => {
        f.removeAttribute('aria-invalid');
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      fields.forEach((f) => f.removeAttribute('aria-invalid'));

      const name = (nameEl?.value || '').trim().slice(0, 80);
      const phone = (phoneEl?.value || '').trim().slice(0, 24);
      const email = (emailEl?.value || '').trim().slice(0, 120);
      const serviceText = serviceEl && serviceEl.selectedIndex >= 0
        ? (serviceEl.options[serviceEl.selectedIndex].text || '').trim().slice(0, 80)
        : '';
      const message = (messageEl?.value || '').trim().slice(0, 1000);

      const digits = phone.replace(/\D/g, '');
      const emailOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      let firstInvalid = null;
      let errMsg = '';
      if (name.length < 2) {
        firstInvalid = nameEl;
        errMsg = 'Please enter your full name (at least 2 characters).';
      } else if (digits.length < 7 || digits.length > 15) {
        firstInvalid = phoneEl;
        errMsg = 'Please enter a valid phone number.';
      } else if (!emailOk) {
        firstInvalid = emailEl;
        errMsg = 'Please enter a valid email address or leave it blank.';
      } else if (!serviceEl || !serviceEl.value) {
        firstInvalid = serviceEl;
        errMsg = 'Please select the piling service you require.';
      } else if (message.length < 5) {
        firstInvalid = messageEl;
        errMsg = 'Please provide a brief description of your project or site location.';
      }

      if (firstInvalid) {
        firstInvalid.setAttribute('aria-invalid', 'true');
        firstInvalid.focus();
        setStatus(errMsg, true);
        return;
      }

      setStatus('Thank you! Opening WhatsApp to send your quote request directly to our engineers...', false);

      const text = [
        '*New Piling Quote Enquiry*',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || 'N/A'}`,
        `Service Needed: ${serviceText}`,
        `Project Details: ${message}`
      ].join('\n');

      const waUrl = `https://wa.me/919884443705?text=${encodeURIComponent(text)}`;
      setTimeout(() => {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        contactForm.reset();
      }, 600);
    });
  }

  // 12. Light Studio 3D Piling & Rebar Cage inside Hero Stage (Self-Hosted, Desktop Fine-Pointer Only)
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas && hasFinePointer && !prefersReducedMotion && window.innerWidth >= 1024) {
    const init3D = async () => {
      try {
        const threeUrl = new URL('../vendor/three.module.min.js', currentScriptSrc || window.location.href).href;
        const THREE = await import(threeUrl);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, heroCanvas.clientWidth / heroCanvas.clientHeight, 0.1, 100);
        camera.position.set(0, 0.25, 6.8);

        const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(heroCanvas.clientWidth, heroCanvas.clientHeight, false);

        scene.add(new THREE.AmbientLight(0xffffff, 1.4));
        const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.7);
        keyLight.position.set(4, 5, 5);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xf59e0b, 0.9);
        rimLight.position.set(-4, 2, -2);
        scene.add(rimLight);

        const pileGroup = new THREE.Group();
        scene.add(pileGroup);

        const coreMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.3, roughness: 0.32 });
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.5, 32), coreMat);
        pileGroup.add(core);

        const cageMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.65, roughness: 0.25, wireframe: true });
        const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.70, 0.70, 3.0, 14, 7, true), cageMat);
        pileGroup.add(cage);

        const shadowDisc = new THREE.Mesh(
          new THREE.CircleGeometry(1.05, 32),
          new THREE.MeshBasicMaterial({ color: 0x0b1329, transparent: true, opacity: 0.08 })
        );
        shadowDisc.rotation.x = -Math.PI / 2;
        shadowDisc.position.y = -1.95;
        scene.add(shadowDisc);

        pileGroup.rotation.z = 0.05;

        let mouseX = 0;
        let mouseY = 0;
        window.addEventListener('mousemove', (e) => {
          mouseX = (e.clientX / window.innerWidth - 0.5) * 0.35;
          mouseY = (e.clientY / window.innerHeight - 0.5) * 0.25;
        }, { passive: true });

        let isVisible = true;
        new IntersectionObserver((entries) => {
          isVisible = entries[0].isIntersecting;
        }, { threshold: 0.05 }).observe(heroCanvas);

        window.addEventListener('resize', () => {
          if (!heroCanvas.clientWidth || !heroCanvas.clientHeight) return;
          camera.aspect = heroCanvas.clientWidth / heroCanvas.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(heroCanvas.clientWidth, heroCanvas.clientHeight, false);
        });

        const clock = new THREE.Clock();
        const animate = () => {
          requestAnimationFrame(animate);
          if (!isVisible || document.hidden) return;
          const t = clock.getElapsedTime();
          pileGroup.rotation.y += 0.004;
          pileGroup.position.y = Math.sin(t * 1.4) * 0.10;
          pileGroup.rotation.x += (mouseY - pileGroup.rotation.x) * 0.05;
          pileGroup.rotation.z += ((0.05 + mouseX * 0.3) - pileGroup.rotation.z) * 0.05;
          renderer.render(scene, camera);
        };
        animate();
      } catch (_) {}
    };

    window.addEventListener('load', () => {
      init3D();
    });
  }

  // 13. Offline Page Retry Button & Thin Top Page-Transition Progress Bar
  const retryBtn = document.querySelector('[data-retry-connection]');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      window.location.reload();
    });
  }

  const topProgress = document.getElementById('stv-top-progress');
  if (topProgress && !prefersReducedMotion) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) return;
      try {
        const dest = new URL(a.href, window.location.href);
        if (dest.origin === window.location.origin && dest.pathname !== window.location.pathname) {
          topProgress.classList.add('active');
        }
      } catch (_) {}
    });
    window.addEventListener('pageshow', () => {
      topProgress.classList.remove('active');
    });
  }

  // 14. Service Worker Registration (HTTPS / Localhost, after window load)
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
})();
