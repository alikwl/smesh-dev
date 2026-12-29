// Consent-gated analytics events for Smesh.dev.
// Consent Mode v2 and the Google Analytics tag are initialized in BaseLayout.

function analyticsAllowed() {
  return typeof window.smeshAnalyticsAllowed === 'function' && window.smeshAnalyticsAllowed();
}

function placementOf(link) {
  const explicit = link.getAttribute('data-analytics-placement');
  if (explicit) return explicit;
  if (link.classList.contains('wa-float')) return 'floating_button';
  if (link.closest('[data-lead-fallback]')) return 'lead_form_fallback';
  if (link.closest('[data-lead-success]')) return 'lead_form_success';
  if (link.closest('header')) return link.closest('.mobile-drawer') ? 'mobile_menu' : 'header';
  if (link.closest('footer')) return 'footer';
  if (link.closest('.legal-contact, .legal-cta')) return 'legal_page';
  const section = link.closest('section[id], section[aria-labelledby], section[class]');
  if (section) {
    const id = section.id || section.getAttribute('aria-labelledby');
    if (id) return 'section:' + id;
    const cls = (section.className || '').split(/\s+/).filter(Boolean)[0];
    if (cls) return 'section:' + cls;
  }
  return 'page_body';
}

export function trackEvent(name, params = {}) {
  if (!analyticsAllowed()) return false;
  const payload = {
    event: name,
    page_path: window.location.pathname,
    ...params,
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
  const gaName = name === 'lead_form_submit' ? (params.result === 'sent' ? 'generate_lead' : null) : name;
  if (gaName && typeof window.gtag === 'function') {
    const gaParams = { page_path: window.location.pathname };
    Object.keys(params).forEach((key) => {
      if (params[key] !== undefined) gaParams[key] = params[key];
    });
    window.gtag('event', gaName, gaParams);
  }
  window.dispatchEvent(new CustomEvent('smesh:analytics', { detail: payload }));
  return true;
}

function initAnalytics() {
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target && target.closest('a[href]');
      if (!link) return;
      let url;
      try { url = new URL(link.getAttribute('href') || '', window.location.href); } catch { return; }
      const host = url.hostname.toLowerCase();
      const clickParams = {
        placement: placementOf(link),
        link_url: url.origin + url.pathname,
        transport_type: 'beacon',
      };
      if (host === 'wa.me' || host === 'api.whatsapp.com' || host === 'web.whatsapp.com') {
        trackEvent('whatsapp_click', clickParams);
      } else if (url.protocol === 'whatsapp:') {
        delete clickParams.link_url;
        trackEvent('whatsapp_click', clickParams);
      } else if (host === 'calendly.com' || host === 'www.calendly.com') {
        trackEvent('booking_click', clickParams);
      }
    },
    true
  );

  document.addEventListener(
    'play',
    (event) => {
      const video = event.target;
      if (!(video instanceof HTMLVideoElement)) return;
      // Decorative autoplay loops start on their own; only count plays the visitor starts.
      if (video.hasAttribute('data-autoplay-loop') && video.dataset.userStarted !== 'true') return;
      const source = video.currentSrc || video.querySelector('source')?.getAttribute('src') || video.getAttribute('src') || '';
      const card = video.closest('[id]');
      trackEvent('video_play', {
        video_src: source.replace(window.location.origin, ''),
        video_id: card ? card.id : undefined,
        placement: video.closest('section[id]')?.id || 'page_body',
      });
    },
    true
  );

  document.addEventListener(
    'pointerdown',
    (event) => {
      const video = event.target;
      if (video instanceof HTMLVideoElement && video.hasAttribute('data-autoplay-loop')) video.dataset.userStarted = 'true';
    },
    true
  );
  document.addEventListener(
    'keydown',
    (event) => {
      const video = event.target;
      if (video instanceof HTMLVideoElement && video.hasAttribute('data-autoplay-loop')) video.dataset.userStarted = 'true';
    },
    true
  );

  window.addEventListener('smesh:lead-form-submit', (event) => {
    const detail = event.detail || {};
    trackEvent('lead_form_submit', {
      form_id: detail.formId || 'project_brief',
      result: detail.result || 'submitted',
      package: detail.package || undefined,
    });
  });
}

initAnalytics();
