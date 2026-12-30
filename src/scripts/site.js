import './analytics.js';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initNav() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-menu-backdrop]');
  if (!toggle || !drawer) return;

  const setOpen = (open, restoreFocus = false) => {
    drawer.hidden = !open;
    drawer.classList.toggle('is-open', open);
    if (backdrop) {
      backdrop.hidden = !open;
      backdrop.classList.toggle('is-open', open);
    }
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-locked', open);
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => {
    const next = toggle.getAttribute('aria-expanded') !== 'true';
    setOpen(next);
  });

  if (backdrop) {
    backdrop.addEventListener('click', () => setOpen(false));
  }

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });
}

function initReveals() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;
  if (reduceMotion) {
    nodes.forEach((node) => node.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
  );
  nodes.forEach((node) => observer.observe(node));
}

function initTabs(rootSelector, tabSelector, panelSelector) {
  document.querySelectorAll(rootSelector).forEach((root) => {
    const tabs = [...root.querySelectorAll(tabSelector)];
    const panels = [...root.querySelectorAll(panelSelector)];
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.getAttribute('data-tab');
        tabs.forEach((item) => item.setAttribute('aria-selected', String(item === tab)));
        panels.forEach((panel) => {
          panel.hidden = panel.getAttribute('data-panel') !== id;
        });
      });
    });
  });
}

function initExclusive(buttonSelector, panelSelector, activeClass = 'is-active') {
  const buttons = [...document.querySelectorAll(buttonSelector)];
  const panels = [...document.querySelectorAll(panelSelector)];
  if (!buttons.length) return;
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.getAttribute('data-target');
      buttons.forEach((item) => {
        const on = item === button;
        item.classList.toggle(activeClass, on);
        if (item.hasAttribute('aria-pressed')) item.setAttribute('aria-pressed', String(on));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.getAttribute('data-panel') !== id;
      });
    });
  });
}

function initFaq() {
  document.querySelectorAll('[data-faq]').forEach((item) => {
    const button = item.querySelector('button');
    const panel = item.querySelector('p');
    if (!button || !panel) return;
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      const open = panel.hidden;
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    });
  });
}

function initCounters() {
  const nodes = document.querySelectorAll('[data-count]');
  if (!nodes.length) return;
  const run = (node) => {
    const target = Number(node.getAttribute('data-count') || '0');
    if (reduceMotion) {
      node.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      node.textContent = String(Math.round(target * progress));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        run(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });
  nodes.forEach((node) => observer.observe(node));
}

function buildBrief(data) {
  return [
    'SMESH.DEV PROJECT BRIEF',
    '-----------------------',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
    `Stage: ${data.stage}`,
    `Timeline: ${data.timeline}`,
    `Budget: ${data.budget}`,
    '',
    'Project summary',
    data.summary,
    '',
    'Sent from https://smesh.dev/contact',
  ].join('\n');
}

function initBrief() {
  const form = document.querySelector('[data-brief-form]');
  if (!form) return;
  const output = document.querySelector('[data-brief-output]');
  const preview = document.querySelector('[data-brief-preview]');
  const status = document.querySelector('[data-brief-status]');
  const mailBtn = document.querySelector('[data-brief-mail]');
  const copyBtn = document.querySelector('[data-brief-copy]');

  const read = () => {
    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!String(data.name || '').trim()) errors.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ''))) errors.email = 'Enter a valid email.';
    if (!data.service) errors.service = 'Choose a service.';
    if (!data.stage) errors.stage = 'Choose a project stage.';
    if (!data.timeline) errors.timeline = 'Choose a timeline.';
    if (!data.budget) errors.budget = 'Choose a budget range.';
    if (String(data.summary || '').trim().length < 24) errors.summary = 'Add a short project summary (24+ characters).';
    return { data, errors };
  };

  const showErrors = (errors) => {
    form.querySelectorAll('[data-error]').forEach((node) => {
      const key = node.getAttribute('data-error');
      node.textContent = errors[key] || '';
    });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { data, errors } = read();
    showErrors(errors);
    if (Object.keys(errors).length) {
      status.textContent = 'Fix the highlighted fields to generate the brief.';
      return;
    }
    const brief = buildBrief(data);
    preview.textContent = brief;
    output.hidden = false;
    window.dispatchEvent(new CustomEvent('smesh:lead-form-submit', { detail: { formId: 'brief_builder', result: 'brief_generated', package: data.service } }));
    status.textContent = 'Brief ready. Open email or copy it in one click.';
    output.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    output.setAttribute('tabindex', '-1');
    output.focus({ preventScroll: true });
    const subject = encodeURIComponent(`Smesh.dev project brief — ${data.service}`);
    const body = encodeURIComponent(brief);
    mailBtn.setAttribute('href', `mailto:hello@smesh.dev?subject=${subject}&body=${body}`);
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(brief);
        status.textContent = 'Brief copied to the clipboard.';
      } catch {
        status.textContent = 'Copy failed. Select the brief text and copy it manually.';
      }
    };
  });
}


// Rendered only by JS after a submit, so success/fallback text is not part of the static page HTML.
const LEAD_PANELS_HTML = "<div class=\"success-screen\" data-lead-success hidden tabindex=\"-1\"> <div class=\"success-mascot\"> <figure class=\"mascot-companion mascot-sm mascot-align-start mascot-theme-dark mascot-layout-row\" data-mascot=\"celebrating\" data-motion=\"bob\"> <picture class=\"mascot-figure\"> <source srcset=\"/images/mascot/mascot-celebrating.avif\" type=\"image/avif\"> <img src=\"/images/mascot/mascot-celebrating.webp\" alt=\"Smesh.dev studio mascot cheering with both arms raised\" width=\"640\" height=\"640\" loading=\"lazy\" decoding=\"async\"> </picture> <figcaption class=\"mascot-bubble\"> <span class=\"mascot-bubble-label\">Studio mascot</span> <span class=\"mascot-bubble-text\">Brief received. Small celebration, then Haider reads it properly.</span> </figcaption> </figure> </div> <p class=\"kicker\">Brief received</p> <h2>Your brief is with <em>Haider.</em></h2> <p class=\"muted\">Confirmation ID: <strong data-lead-id></strong></p> <p class=\"muted\">Quick replies, directly from Haider.</p> <div class=\"cta-row\" style=\"margin-top:1.2rem;\"> <a class=\"btn btn-primary\" href=\"https://calendly.com/oxixxa/30min\" target=\"_blank\" rel=\"noopener noreferrer\">Book the free 30-min scoping call</a> <a class=\"btn btn-navy\" href=\"https://wa.me/923422222752\" target=\"_blank\" rel=\"noopener noreferrer\">Ping on WhatsApp</a> </div> </div> <div class=\"fallback-screen\" data-lead-fallback hidden tabindex=\"-1\"> <p class=\"kicker\">Send it directly</p> <h2>The form could not reach the inbox <em>just now.</em></h2> <p class=\"muted\">Your brief is still here. Send it on WhatsApp or by email so it is not lost.</p> <div class=\"cta-row\" style=\"margin-top:1.2rem;\"> <a class=\"btn btn-primary\" data-fallback-wa href=\"https://wa.me/923422222752\" target=\"_blank\" rel=\"noopener noreferrer\">Send on WhatsApp</a> <a class=\"btn btn-navy\" data-fallback-mail href=\"mailto:hello@smesh.dev\">Email hello@smesh.dev</a> </div> </div>";

function preselectLeadService() {
  var slug = '';
  try { slug = new URLSearchParams(window.location.search).get('service') || ''; } catch (e) { slug = ''; }
  if (!slug) return;
  document.querySelectorAll('[data-lead-form] select[name="package"]').forEach(function (select) {
    var option = Array.prototype.find.call(select.options, function (o) {
      return o.getAttribute('data-service-slug') === slug;
    });
    if (option) select.value = option.value;
  });
}

function initLeadForms() {
  document.querySelectorAll('[data-lead-form]').forEach((form) => {
    const shell = form.closest('[data-lead-shell]');
    const started = form.querySelector('[data-started-at]');
    const status = form.querySelector('[data-lead-status]');
    const submit = form.querySelector('[data-lead-submit]');
    // Success and fallback panels are created by JS only when a submit finishes.
    let success = null;
    let fallback = null;
    const mountPanels = () => {
      if (success || fallback || !shell) return;
      const tpl = document.createElement('template');
      tpl.innerHTML = LEAD_PANELS_HTML;
      shell.appendChild(tpl.content.cloneNode(true));
      success = shell.querySelector('[data-lead-success]');
      fallback = shell.querySelector('[data-lead-fallback]');
    };
    if (started) started.value = String(Date.now());

    const setError = (key, message) => {
      const node = form.querySelector('[data-error="' + key + '"]');
      if (node) node.textContent = message || '';
      const field = form.elements.namedItem(key);
      if (field && 'setAttribute' in field) {
        if (message) field.setAttribute('aria-invalid', 'true');
        else field.removeAttribute('aria-invalid');
      }
    };

    const read = () => {
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = {};
      if (!String(data.name || '').trim()) errors.name = 'Add your name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || '').trim())) errors.email = 'Add a valid email.';
      if (!String(data.package || '').trim()) errors.package = 'Choose a project type.';
      if (!String(data.budget || '').trim()) errors.budget = 'Choose a budget range.';
      if (String(data.brief || '').trim().length < 24) errors.brief = 'Add a short project brief (24+ characters).';
      return { data, errors };
    };

    const briefText = (data) => [
      'Smesh.dev project brief',
      'Name: ' + data.name,
      'Email: ' + data.email,
      'WhatsApp / phone: ' + (data.phone || '—'),
      'Project type: ' + data.package,
      'Budget: ' + data.budget,
      '',
      data.brief,
    ].join('\n');

    const showFallback = (data) => {
      mountPanels();
      const text = briefText(data);
      const wa = fallback?.querySelector('[data-fallback-wa]');
      const mail = fallback?.querySelector('[data-fallback-mail]');
      if (wa) wa.setAttribute('href', 'https://wa.me/923422222752?text=' + encodeURIComponent(text));
      if (mail) {
        mail.setAttribute(
          'href',
          'mailto:hello@smesh.dev?subject=' + encodeURIComponent('Smesh.dev project brief') + '&body=' + encodeURIComponent(text)
        );
      }
      form.hidden = true;
      if (fallback) {
        fallback.hidden = false;
        fallback.focus({ preventScroll: true });
      }
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const { data, errors } = read();
      ['name', 'email', 'package', 'budget', 'brief'].forEach((key) => setError(key, errors[key] || ''));
      if (Object.keys(errors).length) {
        if (status) status.textContent = 'Fix the highlighted fields before sending.';
        const first = form.querySelector('[aria-invalid="true"]');
        if (first && 'focus' in first) first.focus();
        return;
      }

      const endpoint = form.getAttribute('data-endpoint') || 'https://smesh-lead-intake.smesh-dev.workers.dev/api/lead';
      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Sending…';
      }
      if (status) status.textContent = 'Sending your brief…';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: String(data.name).trim(),
            email: String(data.email).trim(),
            phone: String(data.phone || '').trim(),
            package: String(data.package).trim(),
            budget: String(data.budget).trim(),
            brief: String(data.brief).trim(),
            website_url: String(data.website_url || ''),
            started_at: Number(data.started_at || 0),
          }),
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !payload.ok) throw new Error(payload.error || 'Lead endpoint rejected the brief.');
        form.hidden = true;
        mountPanels();
        if (success) {
          const idNode = success.querySelector('[data-lead-id]');
          if (idNode) idNode.textContent = payload.id || 'received';
          success.hidden = false;
          window.dispatchEvent(new CustomEvent('smesh:lead-form-submit', { detail: { formId: 'project_brief', result: 'sent', package: String(data.package || '') } }));
          success.focus({ preventScroll: true });
        }
      } catch {
        window.dispatchEvent(new CustomEvent('smesh:lead-form-submit', { detail: { formId: 'project_brief', result: 'fallback_shown', package: String(data.package || '') } }));
        showFallback(data);
      } finally {
        if (submit) {
          submit.disabled = false;
          submit.textContent = 'Send project brief';
        }
      }
    });
  });
}

initNav();
initReveals();
initTabs('[data-tabs]', '[data-tab]', '[data-panel]');
initExclusive('[data-standard]', '[data-standard-panel]');
initExclusive('[data-skill]', '[data-skill-panel]');
initExclusive('[data-phase]', '[data-phase-panel]');
initFaq();
initCounters();
initBrief();
preselectLeadService();
initLeadForms();

// Decorative loops: start them only when they scroll into view, so the initial load
// does not download video bytes. Reduced-motion visitors keep the poster frame.
function initAutoplayLoops() {
  const videos = document.querySelectorAll('video[data-autoplay-loop]');
  if (!videos.length || reduceMotion) return;
  const start = (video) => {
    if (video.dataset.loopStarted) return;
    video.dataset.loopStarted = 'true';
    video.muted = true;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
  };
  if (!('IntersectionObserver' in window)) {
    videos.forEach(start);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          start(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '120px 0px', threshold: 0.2 }
  );
  videos.forEach((video) => observer.observe(video));
}

initAutoplayLoops();

// Global playback guard: only ONE audible video may play at a time across the site.
function initMediaGuard() {
  const isMutedDecorative = (v) => v.hasAttribute('data-autoplay-loop') && v.muted;

  const pauseOtherAudible = (active) => {
    if (!(active instanceof HTMLVideoElement) || isMutedDecorative(active)) return;
    document.querySelectorAll('video').forEach((other) => {
      if (other !== active && !other.paused && !isMutedDecorative(other)) {
        other.pause();
      }
    });
  };

  document.addEventListener(
    'play',
    (event) => {
      pauseOtherAudible(event.target);
    },
    true
  );

  document.addEventListener(
    'volumechange',
    (event) => {
      const target = event.target;
      if (target instanceof HTMLVideoElement && !target.paused && !target.muted) {
        pauseOtherAudible(target);
      }
    },
    true
  );
}

initMediaGuard();
