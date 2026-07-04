// src/scripts/codeblocks.js

window.enhanceMarkdownContent = (container) => {
  const root = container || document;

  // 1. Code Blocks (header, language, copy button)
  root.querySelectorAll('pre').forEach((pre) => {
    // Skip if inside dynamic ui widgets or already wrapped
    if (pre.dataset.wrapped) return;
    pre.dataset.wrapped = "true";

    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    const lang = pre.querySelector('code')?.className?.replace('language-', '') || 'code';

    const topBar = document.createElement('div');
    topBar.className = 'code-block-header';
    topBar.innerHTML = `
      <span>${lang}</span>
      <button class="code-block-copy-btn">Copy</button>
    `;
    wrapper.insertBefore(topBar, pre);

    topBar.querySelector('.code-block-copy-btn').addEventListener('click', () => {
      const code = pre.querySelector('code')?.innerText || pre.innerText;
      navigator.clipboard.writeText(code).then(() => {
        const btn = topBar.querySelector('.code-block-copy-btn');
        btn.textContent = 'Copied!';
        btn.style.color = '#1D9E75';
        btn.style.borderColor = '#1D9E75';
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2000);
      });
    });
  });

  // 2. Wrap Tables for responsive horizontal scrolling
  root.querySelectorAll('table').forEach((table) => {
    if (table.parentElement && table.parentElement.classList.contains('table-responsive-wrapper')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'table-responsive-wrapper';

    if (table.parentNode) {
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    }
  });

  // 3. Heading Anchors for H2 and H3
  root.querySelectorAll('.prose h2, .prose h3, .content-body h2, .content-body h3, .prose-shell h2, .prose-shell h3').forEach((h) => {
    // Avoid widgets, navigation, sidebar cards, or explicit no-anchor headings
    if (
      h.closest('header') ||
      h.closest('footer') ||
      h.closest('.unlock-card-container') ||
      h.closest('#mockup-gated-overlay') ||
      h.closest('.site-navigation') ||
      h.classList.contains('no-anchor') ||
      h.closest('.no-anchor')
    ) return;

    // Auto-generate slug ID if not present
    if (!h.id) {
      h.id = h.textContent
        ? h.textContent
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        : 'heading';
    }

    // Prepend deep link anchor if not present
    if (!h.querySelector('.heading-anchor')) {
      const anchor = document.createElement('a');
      anchor.className = 'heading-anchor';
      anchor.href = `#${h.id}`;
      anchor.textContent = '#';
      anchor.setAttribute('aria-label', `Link to section ${h.textContent}`);
      h.insertBefore(anchor, h.firstChild);
    }
  });

  // 4. Image Figures & Lazy Loading
  root.querySelectorAll('img').forEach((img) => {
    // Skip small UI icons, avatar pictures, preview mockup, logos, footer/header, and LCP/hero images
    if (img.getAttribute('fetchpriority') === 'high' || img.getAttribute('loading') === 'eager' || img.classList.contains('blog-hero-image') || img.classList.contains('no-caption') || img.closest('.no-caption') || img.closest('a') || img.closest('header') || img.closest('footer') || img.classList.contains('w-7') || img.classList.contains('w-8') || img.classList.contains('w-9') || img.classList.contains('w-10') || img.classList.contains('w-12') || img.id === 'resource-preview-img' || img.closest('.site-navigation') || img.closest('.unlock-card-container')) return;

    img.setAttribute('loading', 'lazy');

    const altText = img.getAttribute('alt');
    if (altText && img.parentElement && img.parentElement.tagName.toLowerCase() !== 'figure') {
      const figure = document.createElement('figure');
      figure.className = 'prose-figure';

      if (img.parentNode) {
        img.parentNode.insertBefore(figure, img);
        figure.appendChild(img);

        const figcaption = document.createElement('figcaption');
        figcaption.className = 'prose-figcaption';
        figcaption.textContent = altText;
        figure.appendChild(figcaption);
      }
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  window.enhanceMarkdownContent();
});
