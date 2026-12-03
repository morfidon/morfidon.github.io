const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initCourseCards() {
    document.querySelectorAll('.course-card').forEach((card) => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('a')) {
                const link = card.querySelector('.course-link');
                if (link) {
                    link.click();
                }
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const link = card.querySelector('.course-link');
                if (link) {
                    e.preventDefault();
                    link.click();
                }
            }
        });
    });
}

function initScrollProgress() {
    const header = document.querySelector('.site-header');
    if (!header || header.querySelector('.scroll-progress')) {
        return;
    }

    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);

    let ticking = false;
    const update = () => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
        bar.style.transform = `scaleX(${progress})`;
        ticking = false;
    };

    update();
    window.addEventListener(
        'scroll',
        () => {
            if (!ticking) {
                requestAnimationFrame(update);
                ticking = true;
            }
        },
        { passive: true }
    );
}

function initStaggerIndices() {
    document.querySelectorAll('.manifest-lines .manifest-line').forEach((line, idx) => {
        line.style.setProperty('--line-index', idx);
    });

    const staggerGroups = [
        { selector: '.systems-grid .system-item', stepMs: 90 },
        { selector: '.achievement-ledger .achievement-row', stepMs: 75 },
        { selector: '.playbook-band .playbook-col', stepMs: 85 },
        { selector: '.testimonials-strip .testimonial-col', stepMs: 85 },
        { selector: '.course-grid .course-card', stepMs: 95 },
        { selector: '.now-list li', stepMs: 65 },
        { selector: '#skills .skill-badge', stepMs: 18 }
    ];

    staggerGroups.forEach(({ selector, stepMs }) => {
        document.querySelectorAll(selector).forEach((el, idx) => {
            el.classList.add('stagger-item');
            el.style.setProperty('--stagger-delay', `${Math.min(idx * stepMs, 520)}ms`);
        });
    });
}

function initScrollReveal() {
    const revealItems = document.querySelectorAll('.reveal-on-scroll');
    if (!revealItems.length) {
        return;
    }

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        revealItems.forEach((item) => item.classList.add('is-visible'));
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
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
}

function animateCounter(element, delayMs = 0) {
    const target = Number(element.dataset.count || '0');
    const suffix = element.dataset.suffix || '';
    if (!target || prefersReducedMotion()) {
        element.textContent = `${target.toLocaleString('en-US')}${suffix}`;
        return;
    }

    const duration = target >= 1000 ? 1450 : 1050;
    const run = () => {
        const start = performance.now();
        element.textContent = `0${suffix}`;

        const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth easeOutExpo curve for crisp deceleration
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.round(target * eased);
            element.textContent = `${current.toLocaleString('en-US')}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = `${target.toLocaleString('en-US')}${suffix}`;
                element.classList.add('is-counted');
            }
        };

        requestAnimationFrame(step);
    };

    if (delayMs > 0) {
        setTimeout(run, delayMs);
    } else {
        run();
    }
}

function initMetricCounters() {
    // Hero inline counter starts immediately on load
    document.querySelectorAll('.metric-value-inline[data-count]').forEach((el) => {
        animateCounter(el, 260);
    });

    // Section stat strip counters stagger smoothly when scrolled into view
    const sectionCounters = document.querySelectorAll('.metric-value[data-count]');
    if (!sectionCounters.length) {
        return;
    }

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        return;
    }

    const metricsSection = document.getElementById('metrics');
    if (metricsSection) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        sectionCounters.forEach((counter, idx) => {
                            animateCounter(counter, idx * 110);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );
        observer.observe(metricsSection);
    }
}

function initTerminalTyping() {
    const cmdEl = document.querySelector('.terminal-cmd[data-type]');
    if (!cmdEl || prefersReducedMotion()) {
        return;
    }

    const fullText = cmdEl.getAttribute('data-type') || '';
    const caret = cmdEl.parentElement?.querySelector('.terminal-caret');
    if (!fullText) return;

    cmdEl.textContent = '';
    let i = 0;

    const typeNext = () => {
        if (i <= fullText.length) {
            cmdEl.textContent = fullText.slice(0, i);
            i += 1;
            setTimeout(typeNext, 34);
        } else if (caret) {
            caret.classList.add('is-done');
        }
    };

    setTimeout(typeNext, 520);
}

function initScrollTimeline() {
    const timelines = document.querySelectorAll('.vertical-timeline');
    if (!timelines.length) {
        return;
    }

    if (prefersReducedMotion()) {
        timelines.forEach((tl) => {
            tl.style.setProperty('--timeline-progress', '1');
            tl.querySelectorAll('.v-timeline-item').forEach((item) => item.classList.add('is-lit'));
        });
        return;
    }

    let ticking = false;
    const updateTimelines = () => {
        const triggerY = window.innerHeight * 0.72;

        timelines.forEach((tl) => {
            const rect = tl.getBoundingClientRect();
            const total = rect.height || 1;
            const passed = triggerY - rect.top;
            const progress = Math.min(Math.max(passed / total, 0), 1);
            tl.style.setProperty('--timeline-progress', progress.toFixed(3));

            tl.querySelectorAll('.v-timeline-item').forEach((item) => {
                const itemTop = item.getBoundingClientRect().top;
                item.classList.toggle('is-lit', itemTop <= triggerY);
            });
        });

        ticking = false;
    };

    updateTimelines();
    window.addEventListener(
        'scroll',
        () => {
            if (!ticking) {
                requestAnimationFrame(updateTimelines);
                ticking = true;
            }
        },
        { passive: true }
    );
}

function initMagneticButtons() {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) {
        return;
    }

    const buttons = document.querySelectorAll('.cta-button, .nav-cta');
    buttons.forEach((btn) => {
        if (btn.dataset.magneticBound) return;
        btn.dataset.magneticBound = 'true';

        btn.addEventListener('pointermove', (e) => {
            const rect = btn.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            const moveX = relX * 7;
            const moveY = relY * 5;
            btn.style.transform = `translate(${moveX.toFixed(1)}px, ${(moveY - 2).toFixed(1)}px)`;
        });

        btn.addEventListener('pointerleave', () => {
            btn.style.transform = '';
        });
    });
}

function initNavigation() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.site-nav a[data-page]').forEach((link) => {
        const page = link.getAttribute('data-page');
        const isCurrent = page === currentPath || (currentPath === '' && page === 'index.html');
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
            link.setAttribute('aria-current', 'page');
        }
    });

    const toggle = document.querySelector('.nav-toggle');
    const drawer = document.querySelector('.nav-drawer');
    if (toggle && drawer && !toggle.dataset.bound) {
        toggle.dataset.bound = 'true';
        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
            drawer.classList.toggle('is-open', !expanded);
        });

        drawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                toggle.setAttribute('aria-expanded', 'false');
                drawer.classList.remove('is-open');
            });
        });
    }

    const header = document.querySelector('.site-header');
    if (header && !header.dataset.scrollBound) {
        header.dataset.scrollBound = 'true';
        const onScroll = () => {
            header.classList.toggle('is-scrolled', window.scrollY > 12);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    initScrollProgress();
    initMagneticButtons();
}

function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((button) => {
        button.addEventListener('click', async () => {
            const text = button.getAttribute('data-copy');
            if (!text) return;
            try {
                await navigator.clipboard.writeText(text);
                const label = button.querySelector('.copy-label');
                const original = label ? label.textContent : button.textContent;
                if (label) {
                    label.textContent = 'Copied';
                }
                button.classList.add('is-copied');
                setTimeout(() => {
                    if (label) {
                        label.textContent = original;
                    }
                    button.classList.remove('is-copied');
                }, 1800);
            } catch {
                // Fallback ignored
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initStaggerIndices();
    initCourseCards();
    initScrollReveal();
    initMetricCounters();
    initTerminalTyping();
    initScrollTimeline();
    initCopyButtons();
    initNavigation();
});

document.addEventListener('common-elements-loaded', () => {
    initNavigation();
});
