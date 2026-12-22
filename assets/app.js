(() => {
  'use strict';

  const STORAGE_KEY = 'atomspeak_lang';

  const META = {
    zh: {
      htmlLang: 'zh-CN',
      title: '极简沟通 · Atomspeak — 以「选择」为核心的沟通判断与自我修炼系统',
      description:
        '张零历时十三年原创的《极简沟通》体系主页：涵盖三大困局、间隙三问、核心原则、状态象限、目标模型、ACE 台下训练边界，以及中英双语 1:1 同构的公开 .kdna 判断资产 v1.1.0（CC BY-NC-SA 4.0 非商业署名共享，保留独家商业版权）。',
      notFoundTitle: '页面未找到 (404) · 极简沟通 Atomspeak',
      navLabel: '主导航',
      footerNavLabel: '页脚链接',
      indexLabel: '体系结构索引',
      menuLabel: '切换导航菜单',
      langToggleText: 'EN',
      langToggleAria: 'Switch page language to English',
      copyAria: '复制 KDNA CLI 0.47.12 两步闭合读取命令',
      copied: '已复制',
      copyFailed: '复制失败',
      pauseMotion: '暂停图示动效',
      resumeMotion: '恢复图示动效',
      svgPrinciples: '极简沟通核心原则模型图：平衡、路径、主体、权益四原则环绕中心原则',
      svgQuadrant: '极简沟通状态象限模型图：纵轴对方情绪感受好坏，横轴对方认知价值意义大小，含友好型、理想型、破坏型、风险型',
      svgGoal: '极简沟通目标模型图：连接、影响、协作三圆相交构成七种目标类型，含三种基本目标类型与四种组合目标类型',
    },
    en: {
      htmlLang: 'en',
      title: 'Minimalist Communication · Atomspeak — A Judgment & Self-Cultivation System Centered on Choice',
      description:
        'Official home of Minimalist Communication by Zhang Ling: thirteen years of original work covering the Three Traps, the Three Live Questions, three independent tools, off-stage ACE practice, and the bilingual publicly available .kdna judgment assets v1.1.0 (CC BY-NC-SA 4.0, free for non-commercial use).',
      notFoundTitle: 'Page Not Found (404) · Minimalist Communication Atomspeak',
      navLabel: 'Primary',
      footerNavLabel: 'Footer',
      indexLabel: 'System structure',
      menuLabel: 'Toggle menu',
      langToggleText: '中文',
      langToggleAria: '切换页面语言至简体中文',
      copyAria: 'Copy KDNA CLI 0.47.12 quickstart commands',
      copied: 'Copied',
      copyFailed: 'Copy failed',
      pauseMotion: 'Pause diagram motion',
      resumeMotion: 'Resume diagram motion',
      svgPrinciples: 'Core Principles model diagram: Balance, Path, Agency, and Rights orbiting Principles',
      svgQuadrant: 'State Quadrant model diagram: vertical Emotional Experience Good to Poor, horizontal Perceived Value Small to Large, showing Friendly, Ideal, Destructive, and Risky states',
      svgGoal: 'Goal Model diagram: Connection, Influence, and Collaboration overlapping into 7 Goal Types (3 Basic + 4 Composite)',
    },
  };

  function getLang() {
    return document.documentElement.dataset.lang === 'en' ? 'en' : 'zh';
  }

  function updateDiagramMotionUI() {
    const toggle = document.getElementById('motion-toggle');
    if (!toggle) return;
    const lang = getLang();
    const paused = document.documentElement.dataset.motion === 'paused';
    const label = toggle.querySelector('.motion-toggle-label');
    if (label) {
      label.textContent = paused ? META[lang].resumeMotion : META[lang].pauseMotion;
    }
  }

  function applyLang(lang, { syncUrl = false, persist = false } = {}) {
    const normalized = lang === 'en' ? 'en' : 'zh';
    const meta = META[normalized];
    const root = document.documentElement;
    root.dataset.lang = normalized;
    root.lang = meta.htmlLang;

    const is404 = document.body?.dataset.page === '404';
    document.title = is404 ? meta.notFoundTitle : meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && !is404) descEl.setAttribute('content', meta.description);

    const nav = document.querySelector('.site-nav');
    if (nav) nav.setAttribute('aria-label', meta.navLabel);

    const footerNav = document.querySelector('.footer-links-grid');
    if (footerNav) footerNav.setAttribute('aria-label', meta.footerNavLabel);

    const indexAside = document.querySelector('.hero-index-card');
    if (indexAside) indexAside.setAttribute('aria-label', meta.indexLabel);

    const menuBtn = document.querySelector('.menu-button');
    if (menuBtn) menuBtn.setAttribute('aria-label', meta.menuLabel);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = meta.langToggleText;
      langBtn.setAttribute('aria-label', meta.langToggleAria);
    }

    const copyBtn = document.querySelector('.copy-button');
    if (copyBtn) copyBtn.setAttribute('aria-label', meta.copyAria);

    document.querySelectorAll('a[data-href-zh][data-href-en]').forEach((link) => {
      const targetHref = normalized === 'en' ? link.dataset.hrefEn : link.dataset.hrefZh;
      if (targetHref) link.setAttribute('href', targetHref);
    });

    const svgMap = {
      'svg-principles': meta.svgPrinciples,
      'svg-quadrant': meta.svgQuadrant,
      'svg-goal': meta.svgGoal,
    };
    for (const [id, label] of Object.entries(svgMap)) {
      const svg = document.getElementById(id);
      if (svg) svg.setAttribute('aria-label', label);
    }

    updateDiagramMotionUI();

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, normalized);
      } catch {
        // Ignore private browsing storage restrictions.
      }
    }

    if (syncUrl && window.history?.replaceState) {
      const url = new URL(window.location.href);
      if (normalized === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState(null, '', url.toString());
    }

    if (typeof window.__atomspeakMeasureNav === 'function') {
      window.__atomspeakMeasureNav(true);
    }
  }

  /* 1. Responsive Site Navigation (modern-web-guidance: navbar) */
  function initNavbar() {
    const header = document.querySelector('.site-header');
    const inner = header?.querySelector('.header-inner');
    const menu = document.getElementById('site-menu');
    const trigger = header?.querySelector('.menu-button');
    if (!header || !inner || !menu || !trigger) return;

    const supportsNativePopover = Object.hasOwn(HTMLElement.prototype, 'popover');
    let lastInnerWidth = 0;

    function isPopoverOpen() {
      if (supportsNativePopover) {
        try {
          return menu.matches(':popover-open');
        } catch {
          return false;
        }
      }
      return menu.classList.contains(':popover-open');
    }

    function openMenu() {
      if (supportsNativePopover && menu.hasAttribute('popover')) {
        menu.showPopover();
      } else {
        menu.classList.add(':popover-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    }

    function closeMenu() {
      if (supportsNativePopover && menu.hasAttribute('popover')) {
        if (isPopoverOpen()) menu.hidePopover();
      } else {
        menu.classList.remove(':popover-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    }

    if (!supportsNativePopover) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.addEventListener('click', () => {
        if (isPopoverOpen()) closeMenu();
        else openMenu();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isPopoverOpen()) {
          closeMenu();
          trigger.focus();
        }
      });
    }

    // Close collapsed popover when choosing an in-page section anchor.
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a') && !header.classList.contains('is-wide')) {
        closeMenu();
      }
    });

    function measure(force = false) {
      const currentWidth = inner.clientWidth;
      const wasWide = header.classList.contains('is-wide');
      if (!force && !wasWide && currentWidth <= lastInnerWidth) {
        lastInnerWidth = currentWidth;
        return;
      }
      lastInnerWidth = currentWidth;

      const wasOpen = !wasWide && isPopoverOpen();
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');
      menu.classList.remove(':popover-open');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (!fits) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen) openMenu();
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    }

    window.__atomspeakMeasureNav = measure;
    measure(true);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => measure(false));
      ro.observe(inner);
      ro.observe(menu);
    } else {
      window.addEventListener('resize', () => measure(true));
    }
  }

  /* 2. Copy Button with Invoker Commands + Fallback + VoiceOver Repeat Guard */
  function initCopyButtons() {
    const timers = new WeakMap();
    let lastAnnouncement = '';

    function legacyCopy(text) {
      const previousFocus = document.activeElement;
      const field = Object.assign(document.createElement('textarea'), { value: text });
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
      document.body.append(field);
      field.select();
      try {
        return document.execCommand('copy');
      } finally {
        field.remove();
        if (previousFocus && typeof previousFocus.focus === 'function') {
          previousFocus.focus({ preventScroll: true });
        }
      }
    }

    function report(button, ok) {
      const tip = button.nextElementSibling;
      clearTimeout(timers.get(button));
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');

      const lang = getLang();
      let message = ok ? META[lang].copied : META[lang].copyFailed;
      if (message === lastAnnouncement) message += '\u00A0';
      lastAnnouncement = message;

      if (tip) tip.textContent = '';
      void button.offsetWidth;
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
      if (tip) {
        requestAnimationFrame(() => {
          tip.textContent = message;
        });
      }

      timers.set(
        button,
        setTimeout(() => {
          button.removeAttribute('data-copied');
          button.removeAttribute('data-failed');
          if (tip) tip.textContent = '';
        }, 2200)
      );
    }

    async function copyFromTarget(button, target) {
      const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
      if (!text) return;
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
        } else if (!legacyCopy(text)) {
          throw new Error('Copy failed');
        }
        report(button, true);
      } catch {
        if (legacyCopy(text)) {
          report(button, true);
        } else {
          report(button, false);
        }
      }
    }

    if ('CommandEvent' in window) {
      document.addEventListener(
        'command',
        (event) => {
          if (typeof event.command === 'string' && event.command.startsWith('--copy')) {
            if (event.source && event.target) {
              copyFromTarget(event.source, event.target);
            }
          }
        },
        true
      );
    } else {
      document.addEventListener('click', (event) => {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button[command^="--copy"]');
        if (!button) return;
        const targetId = button.getAttribute('commandfor');
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) copyFromTarget(button, target);
      });
    }
  }

  /* 3. SVG Diagram Ambient Motion Control (WCAG 2.2.2 + prefers-reduced-motion) */
  function initDiagramMotion() {
    const svgs = Array.from(document.querySelectorAll('.model-svg'));
    const toggle = document.getElementById('motion-toggle');
    if (!svgs.length) return;

    function setPaused(paused) {
      if (paused) {
        document.documentElement.dataset.motion = 'paused';
      } else {
        delete document.documentElement.dataset.motion;
      }

      for (const svg of svgs) {
        try {
          if (paused && typeof svg.pauseAnimations === 'function') {
            svg.pauseAnimations();
          } else if (!paused && typeof svg.unpauseAnimations === 'function') {
            svg.unpauseAnimations();
          }
        } catch {
          // Ignore browsers without SMIL animation controls.
        }
      }
      updateDiagramMotionUI();
    }

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedQuery.matches) {
      setPaused(true);
    }

    reducedQuery.addEventListener('change', (e) => {
      if (e.matches) setPaused(true);
    });

    if (toggle) {
      toggle.addEventListener('click', () => {
        const isPaused = document.documentElement.dataset.motion === 'paused';
        setPaused(!isPaused);
      });
    }
  }

  /* 4. Language Toggles */
  function initLanguageControls() {
    const toggles = document.querySelectorAll('[data-action="toggle-lang"]');
    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getLang() === 'en' ? 'zh' : 'en';
        applyLang(next, { syncUrl: true, persist: true });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initCopyButtons();
    initDiagramMotion();
    initLanguageControls();
    applyLang(getLang(), { syncUrl: false, persist: false });
  });
})();
