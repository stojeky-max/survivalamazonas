/* Survival Amazonas – interações (JS vanilla, sem dependências) */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var reduceMotion = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var WA_BASE = 'https://wa.me/5592984234125?text=';
  var main = $('#main');

  /* ------------------------------------------------------------------
     1. Header: transparência → fundo translúcido após ~24px
     ------------------------------------------------------------------ */
  var header = $('[data-header]');
  if (header) {
    var syncHeader = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* ------------------------------------------------------------------
     2. Drawer mobile fullscreen (foco preso, Esc, clique fora, scroll lock)
     ------------------------------------------------------------------ */
  var drawer = $('[data-drawer]');
  var navToggle = $('[data-nav-toggle]');
  var lastNavTrigger = null;

  function drawerFocusable() {
    if (!drawer) return [];
    return $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer).filter(function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
    });
  }

  function openDrawer() {
    if (!drawer || !navToggle) return;
    lastNavTrigger = doc.activeElement;
    drawer.hidden = false;
    root.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    var closeBtn = $('[data-drawer-close]', drawer);
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus) {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    root.classList.remove('nav-open');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus !== false) navToggle.focus();
    }
  }

  if (drawer && navToggle) {
    navToggle.addEventListener('click', function () {
      if (drawer.hidden) openDrawer(); else closeDrawer();
    });

    drawer.addEventListener('click', function (e) {
      var closer = e.target.closest('[data-drawer-close]');
      if (closer) { closeDrawer(); return; }
      if (e.target === drawer) { closeDrawer(); return; }
      var link = e.target.closest('a[href]');
      if (link) {
        // Fecha o drawer ao navegar por qualquer link (inclusive âncoras)
        var lang = link.getAttribute('data-lang-option');
        if (lang) { try { localStorage.setItem('lang', lang); } catch (err) {} }
        closeDrawer(false);
      }
    });

    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var items = drawerFocusable();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1120 && !drawer.hidden) closeDrawer(false);
    });
  }

  /* ------------------------------------------------------------------
     3. Reveal ao rolar + barras de progresso (gate: classe reveal-ready)
     ------------------------------------------------------------------ */
  var revealItems = $$('.reveal');
  $$('[data-reveal-group]').forEach(function (group) {
    $$('.reveal', group).forEach(function (el, i) {
      if (!el.style.getPropertyValue('--reveal-delay')) {
        el.style.setProperty('--reveal-delay', Math.min(i, 5) * 70 + 'ms');
      }
    });
  });

  if ('IntersectionObserver' in window) {
    root.classList.add('reveal-ready');
    if (reduceMotion()) {
      revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
      revealItems.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* ------------------------------------------------------------------
     4. Scrollspy (subnavegação sticky das páginas internas)
     ------------------------------------------------------------------ */
  var spyLinks = $$('[data-spy]');
  if (spyLinks.length) {
    var spyMap = spyLinks.map(function (a) {
      var id = (a.getAttribute('href') || '').replace('#', '');
      return { link: a, target: doc.getElementById(id) };
    }).filter(function (x) { return x.target; });
    var spyCurrent = null;
    var spyTicking = false;

    var setSpy = function (item) {
      if (!item || item.link === spyCurrent) return;
      spyCurrent = item.link;
      spyMap.forEach(function (x) {
        if (x.link === item.link) x.link.setAttribute('aria-current', 'location');
        else x.link.removeAttribute('aria-current');
      });
      var list = item.link.closest('.subnav__list');
      if (list && list.scrollWidth > list.clientWidth + 8) {
        var left = item.link.offsetLeft - (list.clientWidth - item.link.offsetWidth) / 2;
        list.scrollTo({ left: Math.max(0, left), behavior: reduceMotion() ? 'auto' : 'smooth' });
      }
    };

    var updateSpy = function () {
      spyTicking = false;
      var headerH = parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 72;
      /* Linha de ativação alinhada ao scroll-padding-top do documento (para que
         âncoras e links diretos ativem exatamente o tópico de destino). */
      var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || (headerH + 72);
      var offset = pad + 6;
      var active = spyMap[0];
      for (var i = 0; i < spyMap.length; i++) {
        if (spyMap[i].target.getBoundingClientRect().top - offset <= 0) active = spyMap[i];
      }
      var atBottom = window.innerHeight + window.scrollY >= (doc.documentElement.scrollHeight - 4);
      if (atBottom) active = spyMap[spyMap.length - 1];
      setSpy(active);
    };

    var requestSpy = function () {
      if (!spyTicking) { spyTicking = true; window.requestAnimationFrame(updateSpy); }
    };

    updateSpy();
    window.addEventListener('scroll', requestSpy, { passive: true });
    window.addEventListener('resize', requestSpy);
    window.addEventListener('load', requestSpy);

    /* Links diretos com âncora: após o carregamento das fontes, reajusta o alvo
       caso a troca de métricas tenha deslocado o conteúdo alguns pixels. */
    if (window.location.hash && doc.fonts && doc.fonts.ready) {
      doc.fonts.ready.then(function () {
        var target = doc.getElementById(window.location.hash.slice(1));
        if (!target) return;
        var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
        var diff = target.getBoundingClientRect().top - pad;
        if (Math.abs(diff) > 1 && Math.abs(diff) < 320) {
          window.scrollTo({ top: Math.max(0, window.scrollY + diff), behavior: 'instant' });
          requestSpy();
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     5. Seletor de idioma flutuante (pílula escura, menu para cima)
     ------------------------------------------------------------------ */
  $$('[data-lang-switch]').forEach(function (sw) {
    var btn = $('.lang__btn', sw);
    var menu = $('.lang__menu', sw);
    if (!btn || !menu) return;
    var opts = $$('.lang__opt', sw);

    function openMenu(focusIndex) {
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      if (typeof focusIndex === 'number' && opts[focusIndex]) opts[focusIndex].focus();
    }
    function closeMenu(refocus) {
      if (menu.hidden) return;
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (menu.hidden) openMenu(); else closeMenu();
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu(e.key === 'ArrowUp' ? opts.length - 1 : 0);
      }
    });
    menu.addEventListener('keydown', function (e) {
      var idx = opts.indexOf(doc.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[(idx + 1) % opts.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(idx - 1 + opts.length) % opts.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); opts[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
      else if (e.key === 'Tab') {
        window.setTimeout(function () { if (!sw.contains(doc.activeElement)) closeMenu(); }, 0);
      }
    });
    doc.addEventListener('click', function (e) {
      if (!menu.hidden && !sw.contains(e.target)) closeMenu();
    });
    opts.forEach(function (opt) {
      opt.addEventListener('click', function (e) {
        var lang = opt.getAttribute('data-lang-option') || opt.getAttribute('lang') || '';
        if (lang) { try { localStorage.setItem('lang', lang); } catch (err) {} }
        var href = opt.getAttribute('href') || '';
        // Preserva a âncora atual ao trocar de idioma
        if (window.location.hash && href.indexOf('#') === -1) {
          e.preventDefault();
          window.location.href = href.split('#')[0] + window.location.hash;
        }
      });
    });
  });

  /* ------------------------------------------------------------------
     6. Copiar e-mail com feedback acessível
     ------------------------------------------------------------------ */
  $$('[data-copy]').forEach(function (btn) {
    var text = btn.getAttribute('data-copy') || '';
    var label = $('[data-copy-text]', btn);
    var wrap = btn.closest('.copy');
    var live = wrap ? $('[data-copy-status]', wrap) : null;
    var timer = null;

    function legacyCopy(value) {
      var ta = doc.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '0'; ta.style.opacity = '0';
      doc.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
      doc.body.removeChild(ta);
      return ok;
    }

    btn.addEventListener('click', function () {
      var finish = function (ok) {
        if (!ok) return;
        btn.classList.add('is-copied');
        if (label) label.textContent = btn.getAttribute('data-copied-label') || 'Kopiert';
        if (live) live.textContent = btn.getAttribute('data-copied-status') || 'Kopiert';
        try { if (main) main.dispatchEvent(new CustomEvent('sa:copied')); } catch (err) {}
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = btn.getAttribute('data-copy-label') || 'Kopieren';
          if (live) live.textContent = '';
        }, 2800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { finish(legacyCopy(text)); });
      } else {
        finish(legacyCopy(text));
      }
    });
  });

  /* ------------------------------------------------------------------
     7. Compositor de mensagem → WhatsApp (sem backend, validação acessível)
     ------------------------------------------------------------------ */
  var form = $('[data-composer]');
  if (form) {
    var fieldKeys = ['name', 'email', 'topic', 'message'];
    var fields = {};
    fieldKeys.forEach(function (key) { fields[key] = doc.getElementById('cf-' + key); });
    var summary = $('[data-form-summary]', form);
    var summaryList = summary ? $('[data-form-summary-list]', summary) : null;
    var summaryTitle = summary ? $('[data-form-summary-title]', summary) : null;
    var statusEl = $('[data-form-status]', form);
    var submitBtn = $('[data-submit]', form);
    var ds = form.dataset;

    var rules = {
      name: function (v) { return v.trim().length >= 2; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      topic: function (v) { return v.trim().length > 0; },
      message: function (v) { return v.trim().length >= 10; }
    };

    function errorEl(key) { return doc.getElementById('err-' + key); }

    function validateField(key, show) {
      var el = fields[key];
      if (!el) return true;
      var ok = rules[key](el.value);
      var err = errorEl(key);
      if (ok) {
        el.removeAttribute('aria-invalid');
        if (err) { err.hidden = true; err.textContent = ''; }
      } else if (show) {
        el.setAttribute('aria-invalid', 'true');
        if (err) { err.textContent = el.getAttribute('data-error') || ds.msgRequired || ''; err.hidden = false; }
      }
      return ok;
    }

    fieldKeys.forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      var evt = el.tagName === 'SELECT' ? 'change' : 'blur';
      el.addEventListener(evt, function () { validateField(key, true); });
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true') validateField(key, true);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var invalid = [];
      fieldKeys.forEach(function (key) {
        if (!validateField(key, true)) invalid.push(key);
      });

      if (invalid.length) {
        if (statusEl) { statusEl.textContent = ''; statusEl.classList.remove('is-error'); }
        if (summary && summaryList) {
          if (summaryTitle) summaryTitle.textContent = ds.msgSummary || '';
          summaryList.innerHTML = '';
          invalid.forEach(function (key) {
            var el = fields[key];
            var err = errorEl(key);
            var li = doc.createElement('li');
            var a = doc.createElement('a');
            a.href = '#' + el.id;
            a.textContent = (el.getAttribute('data-label') || key) + ': ' + (err ? err.textContent : '');
            a.addEventListener('click', function (ev) { ev.preventDefault(); el.focus(); });
            li.appendChild(a);
            summaryList.appendChild(li);
          });
          summary.hidden = false;
        }
        // Foco no primeiro campo inválido (após anunciar o resumo via role=alert)
        if (fields[invalid[0]]) {
          window.setTimeout(function () { fields[invalid[0]].focus(); }, 60);
        }
        return;
      }

      if (summary) summary.hidden = true;

      var name = fields.name.value.trim();
      var email = fields.email.value.trim();
      var topic = fields.topic.value;
      var message = fields.message.value.trim();
      var text = 'Hallo Survival Amazonas! Mein Name ist ' + name + '. E-Mail: ' + email + '. Thema: ' + topic + '. Nachricht: ' + message;
      var url = WA_BASE + encodeURIComponent(text);

      // Abre em nova aba via âncora temporária (respeita noopener noreferrer)
      var a = doc.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.display = 'none';
      doc.body.appendChild(a);
      a.click();
      window.setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 1200);

      if (statusEl) {
        statusEl.classList.remove('is-error');
        statusEl.textContent = ds.msgStatus || '';
      }
      if (submitBtn) {
        submitBtn.classList.add('is-sent');
        window.setTimeout(function () { submitBtn.classList.remove('is-sent'); }, 1200);
      }
    });
  }

  /* ------------------------------------------------------------------
     8. Lightbox acessível com <dialog>
     ------------------------------------------------------------------ */
  var dialog = $('[data-lightbox]');
  var galleries = $$('[data-gallery]');
  if (dialog && galleries.length) {
    var lbImg = $('[data-lb-img]', dialog);
    var lbCaption = $('[data-lb-caption]', dialog);
    var lbCredit = $('[data-lb-credit]', dialog);
    var lbCount = $('[data-lb-count]', dialog);
    var lbClose = $('[data-lb-close]', dialog);
    var lbPrev = $('[data-lb-prev]', dialog);
    var lbNext = $('[data-lb-next]', dialog);
    var lbStage = $('[data-lb-stage]', dialog);
    var lbItems = [];
    var lbIndex = 0;
    var lbOpener = null;
    var preloaded = {};

    function preload(item) {
      if (!item) return;
      var src = item.getAttribute('data-full');
      if (!src || preloaded[src]) return;
      preloaded[src] = true;
      var im = new Image();
      im.src = src;
    }

    function showItem(i) {
      if (!lbItems.length) return;
      lbIndex = (i + lbItems.length) % lbItems.length;
      var item = lbItems[lbIndex];
      var caption = item.getAttribute('data-caption') || '';
      var credit = item.getAttribute('data-credit') || '';
      lbImg.src = item.getAttribute('data-full') || '';
      lbImg.alt = caption || item.getAttribute('aria-label') || '';
      if (lbCaption) lbCaption.textContent = caption;
      if (lbCredit) { lbCredit.textContent = credit; lbCredit.hidden = !credit; }
      if (lbCount) lbCount.textContent = (lbIndex + 1) + ' / ' + lbItems.length;
      preload(lbItems[(lbIndex + 1) % lbItems.length]);
      preload(lbItems[(lbIndex - 1 + lbItems.length) % lbItems.length]);
      var multiple = lbItems.length > 1;
      if (lbPrev) lbPrev.hidden = !multiple;
      if (lbNext) lbNext.hidden = !multiple;
    }

    function openLightbox(btn) {
      var gallery = btn.closest('[data-gallery]');
      lbItems = $$('[data-lightbox-item]', gallery);
      lbOpener = btn;
      showItem(lbItems.indexOf(btn));
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      root.classList.add('nav-open');
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!dialog.open) return;
      if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
      root.classList.remove('nav-open');
      lbImg.removeAttribute('src');
      if (lbOpener) lbOpener.focus();
    }

    galleries.forEach(function (gallery) {
      gallery.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lightbox-item]');
        if (btn) openLightbox(btn);
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { showItem(lbIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { showItem(lbIndex + 1); });

    dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeLightbox(); });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target === lbStage) closeLightbox();
    });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showItem(lbIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); showItem(lbIndex + 1); }
      else if (e.key === 'Home') { e.preventDefault(); showItem(0); }
      else if (e.key === 'End') { e.preventDefault(); showItem(lbItems.length - 1); }
    });

    // Swipe / arrastar
    var swipeX = null, swipeY = null, swipeId = null;
    if (lbStage) {
      lbStage.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        swipeX = e.clientX; swipeY = e.clientY; swipeId = e.pointerId;
      });
      lbStage.addEventListener('pointerup', function (e) {
        if (swipeX === null) return;
        if (swipeId !== null && e.pointerId !== swipeId) return;
        var dx = e.clientX - swipeX;
        var dy = e.clientY - swipeY;
        swipeX = null; swipeY = null; swipeId = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          showItem(dx < 0 ? lbIndex + 1 : lbIndex - 1);
        }
      });
      lbStage.addEventListener('pointercancel', function () { swipeX = null; swipeY = null; swipeId = null; });
    }
  }

  /* ------------------------------------------------------------------
     9. Voltar ao topo (após ~600px)
     ------------------------------------------------------------------ */
  var toTop = $('[data-to-top]');
  if (toTop) {
    var topShown = false;
    var topTimer = null;
    var syncTop = function () {
      var show = window.scrollY > 600;
      if (show === topShown) return;
      topShown = show;
      window.clearTimeout(topTimer);
      if (show) {
        toTop.hidden = false;
        window.requestAnimationFrame(function () { toTop.classList.add('is-visible'); });
      } else {
        toTop.classList.remove('is-visible');
        topTimer = window.setTimeout(function () { if (!topShown) toTop.hidden = true; }, 320);
      }
    };
    syncTop();
    window.addEventListener('scroll', syncTop, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
      var brand = $('.site-header .brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }
})();
