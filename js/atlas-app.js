/**
 * WebGIS Bali 2025 (SENS 11) — Interactive Atlas Engine
 * Vanilla ES6+, zero jQuery/Bootstrap runtime dependencies.
 * Data verified directly against BPS Provinsi Bali 2025 primary tables & QGIS attribute layers.
 */

const BALI_REGENCIES = [
    {
        name: 'Kota Denpasar',
        pemeluk: 676383,
        ibadah: 474,
        rasio: 0.70,
        kelasPemeluk: 'Banyak (> 539.701)',
        kelasIbadah: 'Sedikit (<= 548)',
        pola: 'Beban pemeluk tinggi, fasilitas relatif sedikit',
        rincianIbadah: 'Pura 83, Masjid/Musala 154, Gereja 201, Katolik 13, Wihara 21, Klenteng 2',
        catatan: 'Pemeluk terbanyak kedua di Bali namun rasio terendah (0,70 per 1.000 pemeluk), setengah dari rata-rata provinsi (1,43).'
    },
    {
        name: 'Tabanan',
        pemeluk: 479889,
        ibadah: 1243,
        rasio: 2.59,
        kelasPemeluk: 'Sedang (330.874 - 539.701)',
        kelasIbadah: 'Banyak (> 938)',
        pola: 'Tempat ibadah relatif melimpah',
        rincianIbadah: 'Pura 1.125, Masjid/Musala 36, Gereja 58, Katolik 20, Wihara 4, Klenteng 0',
        catatan: 'Rasio tertinggi se-Bali (2,59 per 1.000 pemeluk), sekitar 3,7 kali rasio Kota Denpasar dan satu-satunya wilayah di kelas ibadah banyak.'
    },
    {
        name: 'Buleleng',
        pemeluk: 830873,
        ibadah: 778,
        rasio: 0.94,
        kelasPemeluk: 'Banyak (> 539.701)',
        kelasIbadah: 'Sedang (549 - 938)',
        pola: 'Pemeluk tertinggi, fasilitas kelas sedang',
        rincianIbadah: 'Pura 481, Masjid/Musala 209, Gereja 65, Katolik 6, Wihara 17, Klenteng 0',
        catatan: 'Menampung pemeluk agama terbesar di Bali (830.873 jiwa), dengan rasio 0,94 di bawah rata-rata provinsi.'
    },
    {
        name: 'Badung',
        pemeluk: 539701,
        ibadah: 719,
        rasio: 1.33,
        kelasPemeluk: 'Sedang (330.874 - 539.701)',
        kelasIbadah: 'Sedang (549 - 938)',
        pola: 'Selaras di kelas sedang',
        rincianIbadah: 'Pura 424, Masjid/Musala 94, Gereja 152, Katolik 38, Wihara 10, Klenteng 1',
        catatan: 'Berada pada kelas sedang di kedua peta tematik dengan rasio 1,33 mendekati rata-rata Bali (1,43).'
    },
    {
        name: 'Gianyar',
        pemeluk: 505275,
        ibadah: 938,
        rasio: 1.86,
        kelasPemeluk: 'Sedang (330.874 - 539.701)',
        kelasIbadah: 'Sedang (549 - 938)',
        pola: 'Selaras di kelas sedang',
        rincianIbadah: 'Pura 886, Masjid/Musala 19, Gereja 26, Katolik 4, Wihara 3, Klenteng 0',
        catatan: 'Selaras di kelas sedang pada kedua peta, dengan batas atas kelas sedang (938 unit) dan rasio 1,86.'
    },
    {
        name: 'Karangasem',
        pemeluk: 539629,
        ibadah: 858,
        rasio: 1.59,
        kelasPemeluk: 'Sedang (330.874 - 539.701)',
        kelasIbadah: 'Sedang (549 - 938)',
        pola: 'Selaras di kelas sedang',
        rincianIbadah: 'Pura 782, Masjid/Musala 68, Gereja 5, Katolik 2, Wihara 1, Klenteng 0',
        catatan: 'Kelas sedang pada peta pemeluk maupun tempat ibadah, dengan rasio 1,59 di atas rata-rata provinsi.'
    },
    {
        name: 'Jembrana',
        pemeluk: 330873,
        ibadah: 276,
        rasio: 0.83,
        kelasPemeluk: 'Sedikit (<= 330.873)',
        kelasIbadah: 'Sedikit (<= 548)',
        pola: 'Rendah di kedua parameter',
        rincianIbadah: 'Pura 22, Masjid/Musala 193, Gereja 42, Katolik 12, Wihara 7, Klenteng 0',
        catatan: 'Masuk kelas sedikit di kedua peta dengan rasio terendah kedua di Bali (0,83 per 1.000 pemeluk).'
    },
    {
        name: 'Bangli',
        pemeluk: 261041,
        ibadah: 548,
        rasio: 2.10,
        kelasPemeluk: 'Sedikit (<= 330.873)',
        kelasIbadah: 'Sedikit (<= 548)',
        pola: 'Populasi sedikit, rasio tertinggi kedua',
        rincianIbadah: 'Pura 535, Masjid/Musala 3, Gereja 5, Katolik 0, Wihara 5, Klenteng 0',
        catatan: 'Meskipun jumlah pemeluk sedikit, rasio ketersediaannya mencapai 2,10 (tertinggi kedua se-Bali).'
    },
    {
        name: 'Klungkung',
        pemeluk: 224454,
        ibadah: 446,
        rasio: 1.99,
        kelasPemeluk: 'Sedikit (<= 330.873)',
        kelasIbadah: 'Sedikit (<= 548)',
        pola: 'Populasi sedikit, rasio tertinggi ketiga',
        rincianIbadah: 'Pura 414, Masjid/Musala 17, Gereja 10, Katolik 2, Wihara 2, Klenteng 1',
        catatan: 'Mencakup daratan Bali dan Nusa Penida; rasio 1,99 merupakan tertinggi ketiga di Provinsi Bali.'
    }
];

function formatID(num) {
    return Number(num).toLocaleString('id-ID');
}

function formatRatio(num) {
    return Number(num).toFixed(2).replace('.', ',');
}

function showToast(message) {
    let toast = document.getElementById('atlas-live-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'atlas-live-toast';
        toast.className = 'live-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('is-visible');
    }, 2800);
}

function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function observeChartMount(canvas, buildFn) {
    if (!canvas) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        buildFn();
        return;
    }
    const rect = canvas.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.15 && rect.bottom > 0) {
        buildFn();
        return;
    }
    let mounted = false;
    const io = new IntersectionObserver((entries) => {
        if (mounted) return;
        for (const entry of entries) {
            if (entry.isIntersecting) {
                mounted = true;
                io.disconnect();
                buildFn();
                break;
            }
        }
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    io.observe(canvas);
}

function postToActiveMaps(msg) {
    const splitPane = document.getElementById('map-split-pane');
    const mainIframe = document.getElementById('webgis-main-iframe');
    if (splitPane && !splitPane.hidden) {
        splitPane.querySelectorAll('iframe').forEach((frame) => {
            if (frame.contentWindow) {
                frame.contentWindow.postMessage(msg, '*');
            }
        });
    } else if (mainIframe && mainIframe.contentWindow) {
        mainIframe.contentWindow.postMessage(msg, '*');
    }
}

function triggerOneShotClass(el, cls, durationMs) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el._motionTimer);
    el._motionTimer = setTimeout(() => el.classList.remove(cls), durationMs);
}

document.addEventListener('DOMContentLoaded', () => {
    initMotionEngine();
    initMobileNav();
    initMapStudio();
    initRegencyInspector();
    initRatioChart();
    initDistributionCharts();
    initScatterChart();
    initDataTables();
    initReferencesFilter();
    initCopyControls();
    initFigureDialog();
});

/* --------------------------------------------------------------------------
   0. Editorial Cartographic Motion Engine (MOTION 2 — Progressive Enhancement)
   -------------------------------------------------------------------------- */
function initMotionEngine() {
    const reduced = prefersReducedMotion();

    // 0a. Reading Progress Hairline Bar inside sticky header
    const header = document.querySelector('.site-header');
    if (header && !reduced) {
        let bar = header.querySelector('.reading-progress');
        if (!bar) {
            bar = document.createElement('div');
            bar.className = 'reading-progress';
            bar.setAttribute('aria-hidden', 'true');
            header.appendChild(bar);
        }
        let rafPending = false;
        const updateProgress = () => {
            rafPending = false;
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docH > 40 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
            bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        };
        const onScroll = () => {
            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(updateProgress);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        updateProgress();
    }

    // 0b. Non-Uniform Wave Delays & Inline Ratio Bar Stagger
    const waveDelays = [0, 55, 100, 135, 165, 190];
    document.querySelectorAll('[data-stagger="wave"]').forEach((group) => {
        Array.from(group.children).forEach((child, idx) => {
            const delay = waveDelays[Math.min(idx, waveDelays.length - 1)];
            child.style.setProperty('--reveal-delay', delay + 'ms');
        });
    });

    document.querySelectorAll('[data-ratio-bars]').forEach((container) => {
        container.querySelectorAll('.ratio-fill').forEach((barEl, idx) => {
            barEl.style.setProperty('--bar-delay', Math.min(idx * 24, 192) + 'ms');
        });
    });

    // 0c. Progressive Scroll Reveal (never hides content if JS or IO is absent)
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!reduced && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('js-motion-ready');

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });

        const vh = window.innerHeight || 900;
        revealEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < vh * 0.94) {
                el.classList.add('is-visible');
            } else {
                revealObserver.observe(el);
            }
        });
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // 0d. Count-Up Observer for Key Quantitative Metrics (tabular-nums)
    const countEls = Array.from(document.querySelectorAll('[data-countup]'));
    if (countEls.length && !reduced && 'IntersectionObserver' in window) {
        const formatCount = (val, decimals, prefix, suffix) => {
            const core = decimals > 0
                ? val.toFixed(decimals).replace('.', ',')
                : Math.round(val).toLocaleString('id-ID');
            return prefix + core + suffix;
        };

        const runCountUp = (el) => {
            const target = parseFloat(el.getAttribute('data-countup'));
            if (Number.isNaN(target)) return;
            const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            const prefix = el.getAttribute('data-prefix') || '';
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 680;
            const start = performance.now();

            const tick = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 5);
                el.textContent = formatCount(target * eased, decimals, prefix, suffix);
                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = formatCount(target, decimals, prefix, suffix);
                }
            };
            requestAnimationFrame(tick);
        };

        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    countObserver.unobserve(entry.target);
                    runCountUp(entry.target);
                }
            });
        }, { threshold: 0.25 });

        countEls.forEach((el) => countObserver.observe(el));
    }

    // 0e. Interruption-Safe Smooth <details> Collapsible Appendix (WAAPI)
    document.querySelectorAll('details.appendix-box').forEach((details) => {
        const summary = details.querySelector('summary');
        const body = details.querySelector('.appendix-body');
        if (!summary || !body || typeof body.animate !== 'function') return;

        let activeAnim = null;
        let isClosing = false;

        summary.addEventListener('click', (e) => {
            if (prefersReducedMotion()) return;
            e.preventDefault();
            if (activeAnim) {
                activeAnim.cancel();
                activeAnim = null;
            }
            if (!details.open || isClosing) {
                isClosing = false;
                details.open = true;
                activeAnim = body.animate(
                    [
                        { opacity: 0, transform: 'translateY(-6px)' },
                        { opacity: 1, transform: 'translateY(0)' }
                    ],
                    { duration: 260, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
                );
                activeAnim.onfinish = () => { activeAnim = null; };
            } else {
                isClosing = true;
                activeAnim = body.animate(
                    [
                        { opacity: 1, transform: 'translateY(0)' },
                        { opacity: 0, transform: 'translateY(-4px)' }
                    ],
                    { duration: 150, easing: 'cubic-bezier(0.4, 0, 1, 1)' }
                );
                activeAnim.onfinish = () => {
                    details.open = false;
                    isClosing = false;
                    activeAnim = null;
                };
            }
        });
    });
}

/* --------------------------------------------------------------------------
   1. Mobile Drawer Navigation (Accessible, Escape-closable, Focus Restored)
   -------------------------------------------------------------------------- */
function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function closeDrawer(restoreFocus) {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', () => {
        const willOpen = !drawer.classList.contains('is-open');
        drawer.classList.toggle('is-open', willOpen);
        toggle.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            closeDrawer(true);
        }
    });

    drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => closeDrawer(false));
    });
}

/* --------------------------------------------------------------------------
   2. Interactive WebGIS Map Studio (Tabs, Loading State, Split, Fullscreen)
   -------------------------------------------------------------------------- */
function initMapStudio() {
    const studio = document.getElementById('webgis-studio');
    if (!studio) return;

    const btnPemeluk = document.getElementById('tab-map-pemeluk');
    const btnIbadah = document.getElementById('tab-map-ibadah');
    const btnSplit = document.getElementById('tab-map-split');
    const btnFit = document.getElementById('btn-map-fit');
    const btnFullscreen = document.getElementById('btn-map-fullscreen');

    const singlePane = document.getElementById('map-single-pane');
    const splitPane = document.getElementById('map-split-pane');
    const mainIframe = document.getElementById('webgis-main-iframe');
    const loader = document.getElementById('map-loading-state');

    const legendPemeluk = document.getElementById('legend-pemeluk');
    const legendIbadah = document.getElementById('legend-ibadah');

    const tabs = [btnPemeluk, btnIbadah, btnSplit].filter(Boolean);
    let splitInitialized = false;

    function showLoader() {
        if (!loader) return;
        loader.classList.remove('is-hidden');
        clearTimeout(loader._fallback);
        loader._fallback = setTimeout(() => loader.classList.add('is-hidden'), 1800);
    }

    if (mainIframe && loader) {
        const hideLoader = () => {
            clearTimeout(loader._fallback);
            loader.classList.add('is-hidden');
        };
        mainIframe.addEventListener('load', hideLoader);
        try {
            if (mainIframe.contentDocument && mainIframe.contentDocument.readyState === 'complete') {
                hideLoader();
            }
        } catch {
            // Cross-origin file:// fallback handled by timer
        }
        loader._fallback = setTimeout(hideLoader, 700);
    }

    function activateTab(activeBtn) {
        tabs.forEach((btn) => {
            const selected = btn === activeBtn;
            btn.setAttribute('aria-selected', String(selected));
            btn.setAttribute('tabindex', selected ? '0' : '-1');
        });
    }

    if (btnPemeluk) {
        btnPemeluk.addEventListener('click', () => {
            const wasSplit = splitPane && !splitPane.hidden;
            activateTab(btnPemeluk);
            if (singlePane) {
                singlePane.hidden = false;
                if (wasSplit) triggerOneShotClass(singlePane, 'is-entering', 240);
            }
            if (splitPane) splitPane.hidden = true;
            if (mainIframe && !mainIframe.getAttribute('src').includes('pemeluk-agama')) {
                showLoader();
                mainIframe.src = 'maps/pemeluk-agama/map.html';
            }
            if (legendPemeluk) legendPemeluk.hidden = false;
            if (legendIbadah) legendIbadah.hidden = true;
        });
    }

    if (btnIbadah) {
        btnIbadah.addEventListener('click', () => {
            const wasSplit = splitPane && !splitPane.hidden;
            activateTab(btnIbadah);
            if (singlePane) {
                singlePane.hidden = false;
                if (wasSplit) triggerOneShotClass(singlePane, 'is-entering', 240);
            }
            if (splitPane) splitPane.hidden = true;
            if (mainIframe && !mainIframe.getAttribute('src').includes('tempat-ibadah')) {
                showLoader();
                mainIframe.src = 'maps/tempat-ibadah/map.html';
            }
            if (legendPemeluk) legendPemeluk.hidden = true;
            if (legendIbadah) legendIbadah.hidden = false;
        });
    }

    if (btnSplit) {
        btnSplit.addEventListener('click', () => {
            activateTab(btnSplit);
            if (singlePane) singlePane.hidden = true;
            if (splitPane) {
                splitPane.hidden = false;
                triggerOneShotClass(splitPane, 'is-entering', 240);
                if (!splitInitialized) {
                    splitPane.querySelectorAll('iframe[data-src]').forEach((f) => {
                        f.src = f.getAttribute('data-src');
                    });
                    splitInitialized = true;
                }
            }
            if (legendPemeluk) legendPemeluk.hidden = false;
            if (legendIbadah) legendIbadah.hidden = false;
        });
    }

    // Keyboard navigation between tabs (WAI-ARIA APG)
    tabs.forEach((tab, idx) => {
        tab.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                const next = tabs[(idx + 1) % tabs.length];
                next.focus();
                next.click();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
                prev.focus();
                prev.click();
            }
        });
    });

    function triggerFitToLayer() {
        triggerOneShotClass(btnFit, 'is-fitting', 300);
        postToActiveMaps({ type: 'atlas:fit-to-layer' });
        showToast('Tampilan peta dipusatkan ke seluruh Provinsi Bali.');
    }

    if (btnFit) {
        btnFit.addEventListener('click', triggerFitToLayer);
    }

    function setFullscreen(isFull) {
        studio.classList.toggle('is-fullscreen', isFull);
        document.body.style.overflow = isFull ? 'hidden' : '';
        if (btnFullscreen) {
            btnFullscreen.setAttribute('aria-pressed', String(isFull));
            btnFullscreen.textContent = isFull ? 'Keluar Layar Penuh' : 'Layar Penuh';
        }
    }

    if (btnFullscreen) {
        btnFullscreen.addEventListener('click', () => {
            setFullscreen(!studio.classList.contains('is-fullscreen'));
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && studio.classList.contains('is-fullscreen')) {
                setFullscreen(false);
                btnFullscreen.focus();
            }
        });
    }
}

/* --------------------------------------------------------------------------
   3. Quick Regency Inspector (peta.html)
   -------------------------------------------------------------------------- */
function initRegencyInspector() {
    const chips = document.querySelectorAll('.regency-chip[data-regency]');
    if (!chips.length) return;

    const elName = document.getElementById('rq-name');
    const elNote = document.getElementById('rq-note');
    const elDetail = document.getElementById('rq-detail');
    const elPemeluk = document.getElementById('rq-pemeluk');
    const elIbadah = document.getElementById('rq-ibadah');
    const elRasio = document.getElementById('rq-rasio');
    const elPola = document.getElementById('rq-pola');

    const readout = document.querySelector('.regency-readout');

    function renderRegency(name) {
        const rec = BALI_REGENCIES.find((r) => r.name === name);
        if (!rec) return;
        if (elName) elName.textContent = rec.name;
        if (elNote) elNote.textContent = rec.catatan;
        if (elDetail) elDetail.textContent = rec.rincianIbadah;
        if (elPemeluk) elPemeluk.textContent = formatID(rec.pemeluk);
        if (elIbadah) elIbadah.textContent = formatID(rec.ibadah) + ' unit';
        if (elRasio) {
            elRasio.textContent = formatRatio(rec.rasio);
            elRasio.className = rec.rasio <= 0.70 ? 'ratio-highlight-orange' : (rec.rasio >= 1.99 ? 'ratio-highlight-blue' : '');
            if (rec.name === 'Tabanan') elRasio.className = 'ratio-highlight-green';
        }
        if (elPola) elPola.textContent = rec.pola;
        triggerOneShotClass(readout, 'is-updating', 240);
    }

    chips.forEach((chip) => {
        chip.addEventListener('click', () => {
            chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
            chip.setAttribute('aria-pressed', 'true');
            const name = chip.getAttribute('data-regency');
            renderRegency(name);
            postToActiveMaps({ type: 'atlas:zoom-regency', name });
        });
    });
}

/* --------------------------------------------------------------------------
   4. Chart 1: Ratio Horizontal Bar Chart (Exact match to Gambar 4 SENS 11)
   -------------------------------------------------------------------------- */
function initRatioChart() {
    const canvas = document.getElementById('chartRasioBali');
    if (!canvas) return;
    if (typeof Chart === 'undefined') {
        showChartFallback(canvas, 'Grafik interaktif membutuhkan pustaka Chart.js. Lihat Gambar 4 statis pada bagian dokumentasi.');
        return;
    }

    // Exact descending order & color scheme from SENS 11 Gambar 4
    const rows = [
        { label: 'Tabanan', value: 2.59, color: '#98C4AA' },
        { label: 'Bangli', value: 2.10, color: '#1D5EA8' },
        { label: 'Klungkung', value: 1.99, color: '#1D5EA8' },
        { label: 'Gianyar', value: 1.86, color: '#98C4AA' },
        { label: 'Karangasem', value: 1.59, color: '#98C4AA' },
        { label: 'Rata-rata Bali', value: 1.43, color: '#8B9692' },
        { label: 'Badung', value: 1.33, color: '#98C4AA' },
        { label: 'Buleleng', value: 0.94, color: '#98C4AA' },
        { label: 'Jembrana', value: 0.83, color: '#98C4AA' },
        { label: 'Kota Denpasar', value: 0.70, color: '#D95F0E' }
    ];

    const valueLabelPlugin = {
        id: 'ratioValueLabels',
        afterDatasetsDraw(chart) {
            const { ctx } = chart;
            const meta = chart.getDatasetMeta(0);
            ctx.save();
            ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = '#0F1F2E';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            meta.data.forEach((bar, i) => {
                const txt = formatRatio(rows[i].value);
                ctx.fillText(txt, bar.x + 8, bar.y);
            });
            ctx.restore();
        }
    };

    observeChartMount(canvas, () => {
        const reduced = prefersReducedMotion();
        new Chart(canvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: rows.map((r) => r.label),
                datasets: [
                    {
                        label: 'Tempat ibadah per 1.000 pemeluk',
                        data: rows.map((r) => r.value),
                        backgroundColor: rows.map((r) => r.color),
                        borderRadius: 3,
                        barPercentage: 0.72
                    }
                ]
            },
            plugins: [valueLabelPlugin],
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                animation: reduced ? false : {
                    duration: 680,
                    easing: 'easeOutQuart',
                    delay(ctx) {
                        return ctx.type === 'data' && ctx.mode === 'default'
                            ? Math.round(Math.pow(ctx.dataIndex, 0.85) * 42)
                            : 0;
                    }
                },
                layout: {
                    padding: { right: 44 }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label(ctx) {
                                const name = rows[ctx.dataIndex].label;
                                const val = formatRatio(ctx.parsed.x);
                                if (name === 'Kota Denpasar') return ` ${val} per 1.000 pemeluk (terendah di Bali)`;
                                if (name === 'Bangli' || name === 'Klungkung') return ` ${val} per 1.000 pemeluk (tertinggi ke-2/ke-3 meski pemeluk sedikit)`;
                                if (name === 'Rata-rata Bali') return ` ${val} per 1.000 pemeluk (acuan Provinsi Bali)`;
                                if (name === 'Tabanan') return ` ${val} per 1.000 pemeluk (tertinggi di Bali)`;
                                return ` ${val} per 1.000 pemeluk`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 3.0,
                        ticks: {
                            stepSize: 0.5,
                            color: '#3F5062',
                            callback: (v) => String(v).replace('.', ',')
                        },
                        title: {
                            display: true,
                            text: 'Tempat ibadah per 1.000 pemeluk',
                            color: '#0F1F2E',
                            font: { weight: '600', size: 12 }
                        },
                        grid: { color: '#E2E6EA' }
                    },
                    y: {
                        ticks: {
                            color: '#0F1F2E',
                            font: (ctx) => ({
                                weight: ['Kota Denpasar', 'Rata-rata Bali', 'Tabanan'].includes(rows[ctx.index]?.label) ? '700' : '500',
                                size: 12
                            })
                        },
                        grid: { display: false }
                    }
                }
            }
        });
    });
}

/* --------------------------------------------------------------------------
   5. Charts 2 & 3: Composition of Adherents & Places of Worship (data.html)
   -------------------------------------------------------------------------- */
function initDistributionCharts() {
    const ctxAgama = document.getElementById('chartAgamaBali');
    if (ctxAgama) {
        if (typeof Chart === 'undefined') {
            showChartFallback(ctxAgama, 'Pustaka grafik tidak termuat. Data lengkap tersedia pada Tabel Atribut 1 di bawah.');
        } else {
            observeChartMount(ctxAgama, () => {
                const reduced = prefersReducedMotion();
                new Chart(ctxAgama.getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Hindu (86,38%)', 'Islam (10,31%)', 'Protestan (1,74%)', 'Katolik (0,87%)', 'Budha (0,68%)', 'Konghucu & Kepercayaan (0,02%)'],
                        datasets: [{
                            data: [3790611, 452232, 76566, 38003, 29962, 744],
                            backgroundColor: ['#00441B', '#1D5EA8', '#006064', '#B94A08', '#8B9692', '#C5CED6'],
                            borderColor: '#FFFFFF',
                            borderWidth: 2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        animation: reduced ? false : {
                            duration: 720,
                            easing: 'easeOutQuart',
                            animateRotate: true,
                            animateScale: false
                        },
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: { color: '#0F1F2E', boxWidth: 12, padding: 12, font: { size: 11.5 } }
                            },
                            tooltip: {
                                callbacks: {
                                    label(ctx) {
                                        const pct = ((ctx.parsed / 4388118) * 100).toFixed(2).replace('.', ',');
                                        return ` ${ctx.label.split(' (')[0]}: ${formatID(ctx.parsed)} jiwa (${pct}%)`;
                                    }
                                }
                            }
                        }
                    }
                });
            });
        }
    }

    const ctxIbadah = document.getElementById('chartIbadahBali');
    if (ctxIbadah) {
        if (typeof Chart === 'undefined') {
            showChartFallback(ctxIbadah, 'Pustaka grafik tidak termuat. Data lengkap tersedia pada Tabel Atribut 2 di bawah.');
        } else {
            observeChartMount(ctxIbadah, () => {
                const reduced = prefersReducedMotion();
                new Chart(ctxIbadah.getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['Pura (Umum)', 'Masjid & Musala', 'Gereja Protestan', 'Katolik', 'Wihara/Cetya', 'Klenteng'],
                        datasets: [{
                            label: 'Jumlah unit',
                            data: [4752, 793, 564, 97, 70, 4],
                            backgroundColor: ['#08306B', '#1D5EA8', '#006064', '#526375', '#8B9692', '#B94A08'],
                            borderRadius: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        animation: reduced ? false : {
                            duration: 650,
                            easing: 'easeOutQuart',
                            delay(ctx) {
                                return ctx.type === 'data' && ctx.mode === 'default' ? ctx.dataIndex * 50 : 0;
                            }
                        },
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                callbacks: {
                                    label(ctx) {
                                        return ` ${formatID(ctx.parsed.y)} unit`;
                                    }
                                }
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                ticks: { color: '#3F5062', callback: (v) => formatID(v) },
                                title: { display: true, text: 'Jumlah unit fasilitas', color: '#0F1F2E', font: { size: 12, weight: '600' } },
                                grid: { color: '#E2E6EA' }
                            },
                            x: {
                                ticks: { color: '#0F1F2E', font: { size: 11.5 } },
                                grid: { display: false }
                            }
                        }
                    }
                });
            });
        }
    }
}

/* --------------------------------------------------------------------------
   6. Chart 4: Scatter Plot Korelasi Pearson (r = 0,35, n = 9)
   -------------------------------------------------------------------------- */
function initScatterChart() {
    const canvas = document.getElementById('chartScatterKorelasi');
    if (!canvas) return;
    if (typeof Chart === 'undefined') {
        showChartFallback(canvas, 'Pustaka grafik tidak termuat. Lihat ringkasan korelasi Pearson r = 0,35 (n = 9) pada teks.');
        return;
    }

    const points = BALI_REGENCIES.map((r) => ({
        x: r.pemeluk,
        y: r.ibadah,
        name: r.name,
        rasio: r.rasio
    }));

    const pointColor = (name) => {
        if (name === 'Kota Denpasar') return '#D95F0E';
        if (name === 'Tabanan') return '#00441B';
        if (name === 'Bangli' || name === 'Klungkung') return '#1D5EA8';
        return '#526375';
    };

    const pointLabelPlugin = {
        id: 'scatterRegencyLabels',
        afterDatasetsDraw(chart) {
            const { ctx } = chart;
            const meta = chart.getDatasetMeta(0);
            ctx.save();
            ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = '#0F1F2E';
            ctx.textBaseline = 'middle';
            meta.data.forEach((pt, idx) => {
                const p = points[idx];
                const alignRight = p.x > 650000;
                ctx.textAlign = alignRight ? 'right' : 'left';
                const dx = alignRight ? -10 : 10;
                const dy = p.name === 'Karangasem' ? -10 : (p.name === 'Badung' ? 12 : 0);
                ctx.fillText(p.name, pt.x + dx, pt.y + dy);
            });
            ctx.restore();
        }
    };

    observeChartMount(canvas, () => {
        const reduced = prefersReducedMotion();
        new Chart(canvas.getContext('2d'), {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Kabupaten / Kota Provinsi Bali (n = 9)',
                    data: points,
                    backgroundColor: points.map((p) => pointColor(p.name)),
                    borderColor: '#FFFFFF',
                    borderWidth: 1.5,
                    pointRadius: points.map((p) => (p.name === 'Kota Denpasar' || p.name === 'Tabanan' ? 8 : 6.5)),
                    pointHoverRadius: 10
                }]
            },
            plugins: [pointLabelPlugin],
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: reduced ? false : {
                    duration: 600,
                    easing: 'easeOutQuart',
                    delay(ctx) {
                        return ctx.type === 'data' && ctx.mode === 'default' ? ctx.dataIndex * 45 : 0;
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label(ctx) {
                                const r = ctx.raw;
                                return ` ${r.name}: ${formatID(r.x)} pemeluk, ${formatID(r.y)} tempat ibadah (rasio ${formatRatio(r.rasio)})`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        min: 150000,
                        max: 900000,
                        title: {
                            display: true,
                            text: 'Jumlah Pemeluk Agama (Jiwa)',
                            color: '#0F1F2E',
                            font: { weight: '600', size: 12 }
                        },
                        ticks: {
                            color: '#3F5062',
                            callback: (v) => (v / 1000) + ' rb'
                        },
                        grid: { color: '#E2E6EA' }
                    },
                    y: {
                        min: 150,
                        max: 1400,
                        title: {
                            display: true,
                            text: 'Jumlah Tempat Peribadatan (Unit)',
                            color: '#0F1F2E',
                            font: { weight: '600', size: 12 }
                        },
                        ticks: {
                            color: '#3F5062',
                            callback: (v) => formatID(v)
                        },
                        grid: { color: '#E2E6EA' }
                    }
                }
            }
        });
    });
}

function showChartFallback(canvas, msg) {
    const p = document.createElement('p');
    p.className = 'empty-state';
    p.textContent = msg;
    canvas.replaceWith(p);
}

/* --------------------------------------------------------------------------
   7. Filterable Tables with Empty State, Sorting & UTF-8 CSV Export
   -------------------------------------------------------------------------- */
function initDataTables() {
    const searchInput = document.getElementById('table-search');
    const resetBtns = document.querySelectorAll('[data-reset-table-search]');
    const tables = document.querySelectorAll('.filterable-table');

    function applyFilter() {
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        tables.forEach((table) => {
            const tbody = table.querySelector('tbody');
            const emptyBox = document.getElementById(table.id + '-empty');
            if (!tbody) return;
            let visible = 0;
            tbody.querySelectorAll('tr').forEach((tr) => {
                const match = !q || tr.textContent.toLowerCase().includes(q);
                tr.hidden = !match;
                if (match) visible += 1;
            });
            if (emptyBox) {
                emptyBox.hidden = visible > 0;
                const qSpan = emptyBox.querySelector('[data-empty-query]');
                if (qSpan) qSpan.textContent = searchInput.value.trim();
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', applyFilter);
    }

    resetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                applyFilter();
                searchInput.focus();
            }
        });
    });

    // Sortable columns
    document.querySelectorAll('.sort-btn[data-sort-col]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const table = btn.closest('table');
            const tbody = table?.querySelector('tbody');
            const th = btn.closest('th');
            if (!tbody || !th) return;

            const colIdx = Number(btn.getAttribute('data-sort-col'));
            const isNumeric = btn.getAttribute('data-sort-type') === 'num';
            const current = th.getAttribute('aria-sort');
            const nextDir = current === 'descending' ? 'ascending' : 'descending';

            table.querySelectorAll('thead th').forEach((h) => h.removeAttribute('aria-sort'));
            th.setAttribute('aria-sort', nextDir);

            const rows = Array.from(tbody.querySelectorAll('tr'));
            rows.sort((a, b) => {
                const aTxt = a.children[colIdx].textContent.trim();
                const bTxt = b.children[colIdx].textContent.trim();
                if (isNumeric) {
                    const aVal = parseFloat(aTxt.replace(/\./g, '').replace(',', '.')) || 0;
                    const bVal = parseFloat(bTxt.replace(/\./g, '').replace(',', '.')) || 0;
                    return nextDir === 'ascending' ? aVal - bVal : bVal - aVal;
                }
                return nextDir === 'ascending' ? aTxt.localeCompare(bTxt, 'id') : bTxt.localeCompare(aTxt, 'id');
            });
            rows.forEach((r) => tbody.appendChild(r));
        });
    });

    // CSV Export
    const btnCsvPemeluk = document.getElementById('btn-export-pemeluk');
    const btnCsvIbadah = document.getElementById('btn-export-ibadah');
    if (btnCsvPemeluk) {
        btnCsvPemeluk.addEventListener('click', () => exportTableToCSV('table-pemeluk', 'data_pemeluk_agama_bali_2025.csv'));
    }
    if (btnCsvIbadah) {
        btnCsvIbadah.addEventListener('click', () => exportTableToCSV('table-ibadah', 'data_tempat_ibadah_bali_2025.csv'));
    }
}

function exportTableToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    if (!table) return;
    const lines = [];
    table.querySelectorAll('tr').forEach((tr) => {
        if (tr.hidden) return;
        const cells = Array.from(tr.querySelectorAll('th, td')).map((cell) => {
            const clean = cell.textContent.replace(/\s+/g, ' ').trim().replace(/"/g, '""');
            return '"' + clean + '"';
        });
        if (cells.length) lines.push(cells.join(','));
    });

    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Berkas ' + filename + ' berhasil diunduh.');
}

/* --------------------------------------------------------------------------
   8. 26 References Category Filter & Search (tentang.html)
   -------------------------------------------------------------------------- */
function initReferencesFilter() {
    const list = document.getElementById('ref-list');
    if (!list) return;

    const chips = document.querySelectorAll('.filter-chip[data-ref-cat]');
    const input = document.getElementById('ref-search');
    const countEl = document.getElementById('ref-count');
    const emptyEl = document.getElementById('ref-empty');
    const resetBtn = document.getElementById('ref-reset');
    const items = Array.from(list.querySelectorAll('.ref-item'));

    let activeCat = 'all';

    function render() {
        const q = (input ? input.value : '').trim().toLowerCase();
        let shown = 0;
        items.forEach((li) => {
            const cat = li.getAttribute('data-cat') || '';
            const matchCat = activeCat === 'all' || cat === activeCat;
            const matchQuery = !q || li.textContent.toLowerCase().includes(q);
            const ok = matchCat && matchQuery;
            li.hidden = !ok;
            if (ok) shown += 1;
        });
        if (countEl) countEl.textContent = 'Menampilkan ' + shown + ' dari ' + items.length + ' referensi';
        if (emptyEl) emptyEl.hidden = shown > 0;
    }

    chips.forEach((chip) => {
        chip.addEventListener('click', () => {
            chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
            chip.setAttribute('aria-pressed', 'true');
            activeCat = chip.getAttribute('data-ref-cat') || 'all';
            render();
        });
    });

    if (input) input.addEventListener('input', render);

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            activeCat = 'all';
            if (input) input.value = '';
            chips.forEach((c) => c.setAttribute('aria-pressed', String(c.getAttribute('data-ref-cat') === 'all')));
            render();
            if (input) input.focus();
        });
    }
}

/* --------------------------------------------------------------------------
   9. Copy Citation (APA / BibTeX) & Email Copy (tentang.html)
   -------------------------------------------------------------------------- */
function initCopyControls() {
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const targetId = btn.getAttribute('data-copy-target');
            const label = btn.getAttribute('data-copy-label') || 'Teks';
            const el = document.getElementById(targetId);
            if (!el) return;
            const text = el.textContent.trim();
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                } else {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                }
                showToast(label + ' disalin ke papan klip.');
            } catch {
                showToast('Gagal menyalin otomatis. Silakan salin manual.');
            }
        });
    });
}

/* --------------------------------------------------------------------------
   10. Native <dialog> Figure Lightbox (Zero jQuery, Full Keyboard Support)
   -------------------------------------------------------------------------- */
function initFigureDialog() {
    const triggers = document.querySelectorAll('.figure-trigger[data-full-src]');
    if (!triggers.length) return;

    let dialog = document.getElementById('atlas-figure-dialog');
    if (!dialog) {
        dialog = document.createElement('dialog');
        dialog.id = 'atlas-figure-dialog';
        dialog.className = 'figure-dialog';
        dialog.innerHTML =
            '<div class="dialog-head">' +
            '<p id="dialog-figure-caption"></p>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="dialog-close-btn" aria-label="Tutup pratinjau gambar">Tutup</button>' +
            '</div>' +
            '<div class="dialog-body"><img id="dialog-figure-img" src="" alt=""></div>';
        document.body.appendChild(dialog);
    }

    const imgEl = dialog.querySelector('#dialog-figure-img');
    const capEl = dialog.querySelector('#dialog-figure-caption');
    const closeBtn = dialog.querySelector('#dialog-close-btn');
    let lastTrigger = null;

    let closingTimer = null;

    function finishClose() {
        clearTimeout(closingTimer);
        dialog.classList.remove('is-closing');
        if (dialog.open) dialog.close();
        if (lastTrigger) lastTrigger.focus();
    }

    function closeDialog() {
        if (!dialog.open || dialog.classList.contains('is-closing')) return;
        if (prefersReducedMotion()) {
            finishClose();
            return;
        }
        dialog.classList.add('is-closing');
        closingTimer = setTimeout(finishClose, 155);
    }

    closeBtn.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) closeDialog();
    });
    dialog.addEventListener('cancel', (e) => {
        if (!prefersReducedMotion()) {
            e.preventDefault();
            closeDialog();
        } else if (lastTrigger) {
            setTimeout(() => lastTrigger.focus(), 0);
        }
    });

    triggers.forEach((btn) => {
        btn.addEventListener('click', () => {
            clearTimeout(closingTimer);
            dialog.classList.remove('is-closing');
            lastTrigger = btn;
            imgEl.src = btn.getAttribute('data-full-src') || '';
            imgEl.alt = btn.getAttribute('data-full-alt') || '';
            capEl.textContent = btn.getAttribute('data-full-caption') || '';
            dialog.showModal();
            closeBtn.focus();
        });
    });
}
