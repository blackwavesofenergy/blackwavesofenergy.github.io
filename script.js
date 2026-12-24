// Photo data structure
const photos = [
    // concert
    { src: 'concert/Brixton Windmill, 1.jpg', title: 'Brixton Windmill, 1', category: 'concert', date: '2025-12-18' },
    { src: 'concert/Brixton Windmill, 13.jpg', title: 'Brixton Windmill, 13', category: 'concert', date: '2025-12-18' },
    { src: 'concert/Brixton Windmill, 5-1.jpg', title: 'Brixton Windmill, 5-1', category: 'concert', date: '2025-12-18' },
    { src: 'concert/Brixton Windmill, 9-2.jpg', title: 'Brixton Windmill, 9-2', category: 'concert', date: '2025-12-18' },

    // landscape
    { src: 'landscape/Aldgate, 6.jpg', title: 'Aldgate, 6', category: 'landscape', date: '2024-07-08' },
    { src: 'landscape/Ashbury, 3.jpg', title: 'Ashbury, 3', category: 'landscape', date: '2024-06-07' },
    { src: 'landscape/Aswan, 15.jpg', title: 'Aswan, 15', category: 'landscape', date: '2024-05-14' },
    { src: 'landscape/Aylesbury, 5-1.jpg', title: 'Aylesbury, 5-1', category: 'landscape', date: '2024-07-31' },
    { src: 'landscape/Box Hill Panorama, 2.jpg', title: 'Box Hill Panorama, 2', category: 'landscape', date: '2023-02-21' },
    { src: 'landscape/Box Hill, Again.jpg', title: 'Box Hill, Again', category: 'landscape', date: '2024-06-07' },
    { src: 'landscape/Brighton Pier, 2.jpg', title: 'Brighton Pier, 2', category: 'landscape', date: '2023-02-19' },
    { src: 'landscape/Hampstead Stroll II, 4.jpg', title: 'Hampstead Stroll II, 4', category: 'landscape', date: '2024-08-07' },
    { src: 'landscape/Hampstead Stroll II, 5-1.jpg', title: 'Hampstead Stroll II, 5-1', category: 'landscape', date: '2024-08-17' },
    { src: 'landscape/Hampstead Stroll II, 6-1-1.jpg', title: 'Hampstead Stroll II, 6-1-1', category: 'landscape', date: '2024-08-17' },
    { src: 'landscape/Hampstead Stroll II, 8.jpg', title: 'Hampstead Stroll II, 8', category: 'landscape', date: '2024-08-17' },
    { src: 'landscape/Marlow, 2-1.jpg', title: 'Marlow, 2-1', category: 'landscape', date: '2024-06-07' },
    { src: 'landscape/Norwich, 17-1.jpg', title: 'Norwich, 17-1', category: 'landscape', date: '2024-06-07' },
    { src: 'landscape/Reigate, 10.jpg', title: 'Reigate, 10', category: 'landscape', date: '2024-06-24' },
    { src: 'landscape/Reigate, 2.jpg', title: 'Reigate, 2', category: 'landscape', date: '2024-06-21' },
    { src: 'landscape/Richmond Park, 2.jpg', title: 'Richmond Park, 2', category: 'landscape', date: '2023-02-21' },
    { src: 'landscape/Surrey Quays, 4.jpg', title: 'Surrey Quays, 4', category: 'landscape', date: '2024-06-18' },
    { src: 'landscape/Thorney Weir, 2.jpg', title: 'Thorney Weir, 2', category: 'landscape', date: '2024-05-15' },
    { src: 'landscape/Whiteleaf Cross, 1.jpg', title: 'Whiteleaf Cross, 1', category: 'landscape', date: '2024-05-10' },

    // nature
    { src: 'nature/Aylesbury, 11.jpg', title: 'Aylesbury, 11', category: 'nature', date: '2024-08-03' },
    { src: 'nature/Aylesbury, 5.jpg', title: 'Aylesbury, 5', category: 'nature', date: '2024-07-31' },
    { src: 'nature/Aylesbury, 8.jpg', title: 'Aylesbury, 8', category: 'nature', date: '2024-07-31' },
    { src: 'nature/Cobham, 1.jpg', title: 'Cobham, 1', category: 'nature', date: '2024-09-19' },
    { src: 'nature/Cobham, 2.jpg', title: 'Cobham, 2', category: 'nature', date: '2024-09-19' },
    { src: 'nature/Hampstead Stroll II, 4.jpg', title: 'Hampstead Stroll II, 4', category: 'nature', date: '2024-08-07' },
    { src: 'nature/Hampstead Stroll, 4-1.jpg', title: 'Hampstead Stroll, 4-1', category: 'nature', date: '2023-02-26' },
    { src: 'nature/Hyde Park, 2.jpg', title: 'Hyde Park, 2', category: 'nature', date: '2024-05-21' },
    { src: 'nature/London Wetland Centre, 12.jpg', title: 'London Wetland Centre, 12', category: 'nature', date: '2024-07-08' },
    { src: 'nature/London Wetland Centre, 13.jpg', title: 'London Wetland Centre, 13', category: 'nature', date: '2024-09-18' },
    { src: 'nature/London Wetland Centre, 2.jpg', title: 'London Wetland Centre, 2', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 3-1.jpg', title: 'London Wetland Centre, 3-1', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 5.jpg', title: 'London Wetland Centre, 5', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 6.jpg', title: 'London Wetland Centre, 6', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 7.jpg', title: 'London Wetland Centre, 7', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 8.jpg', title: 'London Wetland Centre, 8', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 9-1.jpg', title: 'London Wetland Centre, 9-1', category: 'nature', date: '2024-06-26' },
    { src: 'nature/London Wetland Centre, 9.jpg', title: 'London Wetland Centre, 9', category: 'nature', date: '2024-06-26' },
    { src: 'nature/Mersham, 1.jpg', title: 'Mersham, 1', category: 'nature', date: '2024-06-20' },
    { src: 'nature/Mudchute Farm, 5.jpg', title: 'Mudchute Farm, 5', category: 'nature', date: '2024-10-02' },
    { src: 'nature/Northolt, 7.jpg', title: 'Northolt, 7', category: 'nature', date: '2024-06-07' },
    { src: 'nature/RAI + Beatrixpark, 6.jpg', title: 'RAI + Beatrixpark, 6', category: 'nature', date: '2024-06-07' },
    { src: 'nature/Sevenoaks, 1.jpg', title: 'Sevenoaks, 1', category: 'nature', date: '2024-06-07' },
    { src: 'nature/Walthamstow Reservoirs, 1-1.jpg', title: 'Walthamstow Reservoirs, 1-1', category: 'nature', date: '2024-06-07' },
    { src: 'nature/Wisley, 2.jpg', title: 'Wisley, 2', category: 'nature', date: '2024-06-07' },

    // travel
    { src: 'travel/Amsterdam at Night, 1.jpg', title: 'Amsterdam at Night, 1', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Amsterdam at Night, 2.jpg', title: 'Amsterdam at Night, 2', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Amsterdam, 2.jpg', title: 'Amsterdam, 2', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Amsterdam, 7.jpg', title: 'Amsterdam, 7', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Aswan Dam, 1-1.jpg', title: 'Aswan Dam, 1-1', category: 'travel', date: '2024-05-13' },
    { src: 'travel/Aswan, 1.jpg', title: 'Aswan, 1', category: 'travel', date: '2024-01-25' },
    { src: 'travel/Aswan, 5.jpg', title: 'Aswan, 5', category: 'travel', date: '2024-05-13' },
    { src: 'travel/Aswan, 6.jpg', title: 'Aswan, 6', category: 'travel', date: '2024-05-13' },
    { src: 'travel/Aswan, 9.jpg', title: 'Aswan, 9', category: 'travel', date: '2024-05-14' },
    { src: 'travel/Aylesbury, 11.jpg', title: 'Aylesbury, 11', category: 'travel', date: '2024-08-03' },
    { src: 'travel/Aylesbury, 2.jpg', title: 'Aylesbury, 2', category: 'travel', date: '2024-07-31' },
    { src: 'travel/Aylesbury, 4.jpg', title: 'Aylesbury, 4', category: 'travel', date: '2024-07-31' },
    { src: 'travel/Battersea Power Station, 3-1.jpg', title: 'Battersea Power Station, 3-1', category: 'travel', date: '2023-03-02' },
    { src: 'travel/Cairo, 2.jpg', title: 'Cairo, 2', category: 'travel', date: '2024-05-13' },
    { src: 'travel/Chenies, 9.jpg', title: 'Chenies, 9', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Dubai-1-2.jpg', title: 'Dubai-1-2', category: 'travel', date: '2026-04-03' },
    { src: 'travel/Dubai, 1.jpg', title: 'Dubai, 1', category: 'travel', date: '2025-11-28' },
    { src: 'travel/Dubai, 13.jpg', title: 'Dubai, 13', category: 'travel', date: '2025-12-01' },
    { src: 'travel/Dubai, 14.jpg', title: 'Dubai, 14', category: 'travel', date: '2025-12-02' },
    { src: 'travel/Dubai, 17.jpg', title: 'Dubai, 17', category: 'travel', date: '2025-12-06' },
    { src: 'travel/Dubai, 21.jpg', title: 'Dubai, 21', category: 'travel', date: '2025-12-19' },
    { src: 'travel/Dubai, 29.jpg', title: 'Dubai, 29', category: 'travel', date: '2026-04-03' },
    { src: 'travel/Dubai, 30.jpg', title: 'Dubai, 30', category: 'travel', date: '2026-04-10' },
    { src: 'travel/Dubai, 31.jpg', title: 'Dubai, 31', category: 'travel', date: '2026-04-03' },
    { src: 'travel/Dubai, 5.jpg', title: 'Dubai, 5', category: 'travel', date: '2025-11-28' },
    { src: 'travel/Dubai, 7.jpg', title: 'Dubai, 7', category: 'travel', date: '2025-11-28' },
    { src: 'travel/Hampton, 2.jpg', title: 'Hampton, 2', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Keukenhof, 11.jpg', title: 'Keukenhof, 11', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Keukenhof, 26.jpg', title: 'Keukenhof, 26', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Luxor, 7.jpg', title: 'Luxor, 7', category: 'travel', date: '2024-05-31' },
    { src: 'travel/Luxor, 8.jpg', title: 'Luxor, 8', category: 'travel', date: '2024-05-31' },
    { src: 'travel/Medina, 1-1.jpg', title: 'Medina, 1-1', category: 'travel', date: '2025-11-28' },
    { src: 'travel/Montreal, 1.jpg', title: 'Montreal, 1', category: 'travel', date: '2026-10-22' },
    { src: 'travel/Niagara Falls, 1.jpg', title: 'Niagara Falls, 1', category: 'travel', date: '2026-10-22' },
    { src: 'travel/Norwich, 8.jpg', title: 'Norwich, 8', category: 'travel', date: '2024-06-07' },
    { src: 'travel/Suez, 2.jpg', title: 'Suez, 2', category: 'travel', date: '2024-01-25' },
    { src: 'travel/Suez, 4.jpg', title: 'Suez, 4', category: 'travel', date: '2024-05-10' },
    { src: 'travel/Thorney Weir, 3.jpg', title: 'Thorney Weir, 3', category: 'travel', date: '2024-05-31' },
    { src: 'travel/Urban Photography in Toronto, 2.jpg', title: 'Urban Photography in Toronto, 2', category: 'travel', date: '2026-10-22' },

    // urban
    { src: 'urban/Amsterdam at Night, 3.jpg', title: 'Amsterdam at Night, 3', category: 'urban', date: '2024-06-07' },
    { src: 'urban/Amsterdam at Night, 6-2.jpg', title: 'Amsterdam at Night, 6-2', category: 'urban', date: '2024-06-07' },
    { src: 'urban/Amsterdam North, 7.jpg', title: 'Amsterdam North, 7', category: 'urban', date: '2024-06-07' },
    { src: 'urban/Cairo, 7-1.jpg', title: 'Cairo, 7-1', category: 'urban', date: '2024-05-31' },
    { src: 'urban/Camden Market, 5.jpg', title: 'Camden Market, 5', category: 'urban', date: '2024-05-31' },
    { src: 'urban/Hyde Park, 4.jpg', title: 'Hyde Park, 4', category: 'urban', date: '2024-05-23' },
    { src: 'urban/London Cable Car, 2.jpg', title: 'London Cable Car, 2', category: 'urban', date: '2024-05-23' },
    { src: 'urban/London Cable Car, 4.jpg', title: 'London Cable Car, 4', category: 'urban', date: '2024-06-06' },
    { src: 'urban/Outside the Barbican.jpg', title: 'Outside the Barbican', category: 'urban', date: '2023-01-25' },
    { src: 'urban/Purfleet, 6.jpg', title: 'Purfleet, 6', category: 'urban', date: '2024-07-20' },
    { src: 'urban/Surrey Quays, 5.jpg', title: 'Surrey Quays, 5', category: 'urban', date: '2024-06-18' },
    { src: 'urban/Thames Observation Point, 1.jpg', title: 'Thames Observation Point, 1', category: 'urban', date: '2025-03-08' },
    { src: 'urban/Toronto, 5.jpg', title: 'Toronto, 5', category: 'urban', date: '2026-11-26' },
    { src: 'urban/Urban Photography in London, 11-1.jpg', title: 'Urban Photography in London, 11-1', category: 'urban', date: '2025-04-14' },
    { src: 'urban/Urban Photography in London, 11-undenoised.jpg', title: 'Urban Photography in London, 11-undenoised', category: 'urban', date: '2025-04-12' },
    { src: 'urban/Urban Photography in London, 14.jpg', title: 'Urban Photography in London, 14', category: 'urban', date: '2025-04-14' },
    { src: 'urban/Urban Photography in London, 16.jpg', title: 'Urban Photography in London, 16', category: 'urban', date: '2025-04-14' },
    { src: 'urban/Urban Photography in London, 17.jpg', title: 'Urban Photography in London, 17', category: 'urban', date: '2025-04-14' },
    { src: 'urban/Urban Photography in London, 23old.jpg', title: 'Urban Photography in London, 23old', category: 'urban', date: '2025-04-15' },
    { src: 'urban/Urban Photography in London, 24-1.jpg', title: 'Urban Photography in London, 24-1', category: 'urban', date: '2025-04-15' },
    { src: 'urban/Urban Photography in London, 25.jpg', title: 'Urban Photography in London, 25', category: 'urban', date: '2025-04-20' },
    { src: 'urban/Urban Photography in London, 29.jpg', title: 'Urban Photography in London, 29', category: 'urban', date: '2025-04-20' },
    { src: 'urban/Urban Photography in London, 3.jpg', title: 'Urban Photography in London, 3', category: 'urban', date: '2025-04-08' },
    { src: 'urban/Urban Photography in London, 32.jpg', title: 'Urban Photography in London, 32', category: 'urban', date: '2025-04-20' },
    { src: 'urban/Urban Photography in London, 37.jpg', title: 'Urban Photography in London, 37', category: 'urban', date: '2025-04-22' },
    { src: 'urban/Urban Photography in London, 38.jpg', title: 'Urban Photography in London, 38', category: 'urban', date: '2025-04-24' },
    { src: 'urban/Urban Photography in London, 45-1.jpg', title: 'Urban Photography in London, 45-1', category: 'urban', date: '2025-04-26' },
    { src: 'urban/Urban Photography in London, 50.jpg', title: 'Urban Photography in London, 50', category: 'urban', date: '2025-05-05' },
    { src: 'urban/Urban Photography in London, 59.jpg', title: 'Urban Photography in London, 59', category: 'urban', date: '2025-06-23' },

];
// Shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Create photo card HTML
function createPhotoCard(photo) {
    const card = document.createElement('div');
    card.className = 'photo-item';
    card.dataset.category = photo.category;

    // Use thumbnail for grid, store medium path for lightbox.
    // Thumbnails are WebP (see update-photos.sh); medium versions stay JPEG.
    const thumbnailSrc = `thumbnails/${photo.src.replace(/\.jpg$/i, '.webp')}`;
    const mediumSrc = `medium/${photo.src}`;

    // No src yet: loadThumbnails() decides when each thumbnail starts loading
    const img = document.createElement('img');
    img.alt = photo.title;
    img.dataset.src = thumbnailSrc;
    img.addEventListener('contextmenu', (e) => e.preventDefault());
    card.appendChild(img);

    // Add click handler for lightbox
    card.addEventListener('click', () => {
        openLightbox(mediumSrc, photo.title);
    });

    // Start fetching the full-size photo once the pointer rests on a thumbnail,
    // so it's usually ready by the time the click lands
    let hoverTimer;
    card.addEventListener('pointerenter', () => {
        hoverTimer = setTimeout(() => preloadPhoto(mediumSrc), 120);
    });
    card.addEventListener('pointerleave', () => clearTimeout(hoverTimer));

    return card;
}

// Images already requested ahead of time, so each one is only fetched once
const preloaded = new Set();

function preloadPhoto(src) {
    if (preloaded.has(src)) return;
    preloaded.add(src);
    new Image().src = src;
}

// Fade an image in once it has fully loaded (style.css: img.ready), rather
// than letting it paint in blurry passes or pop in
function fadeInWhenLoaded(img) {
    const show = () => img.classList.add('ready');
    if (img.complete && img.naturalWidth > 0) {
        show();
    } else {
        img.addEventListener('load', show, { once: true });
    }
}

// Resolves once every image has loaded (or failed), or after maxWait ms
function whenLoaded(imgs, maxWait) {
    const loads = imgs.map((img) => (img.complete ? Promise.resolve() : new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
    })));
    const timeout = new Promise((resolve) => setTimeout(resolve, maxWait));
    return Promise.race([Promise.all(loads), timeout]);
}

function loadThumbnail(img, priority) {
    if (!img.dataset.src) return; // already loading
    if (priority) img.fetchPriority = priority;
    img.src = img.dataset.src;
    delete img.dataset.src;
    fadeInWhenLoaded(img);
}

// Watches the current grid's off-screen thumbnails (replaced on every re-render)
let thumbObserver = null;

// Thumbnails load in two waves. The ones on screen go first, with the connection
// to themselves; the rest then load two screens ahead of wherever you scroll.
// (Left to the browser, up to 52 started at once on a big screen, so the visible
// ones were held up by ones you hadn't reached, while Safari waited until each
// one was nearly on screen.) Returns a promise for the first wave, capped at 1s
// so a slow connection still gets the grid quickly.
function loadThumbnails(cards) {
    if (thumbObserver) thumbObserver.disconnect();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                loadThumbnail(entry.target.querySelector('img'));
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '200% 0px' });
    thumbObserver = observer;

    // offsetTop is the card's place in the layout, ignoring its entrance animation
    const fold = window.scrollY + window.innerHeight;
    const onScreen = cards.filter((card) => card.offsetTop < fold);
    const later = cards.filter((card) => card.offsetTop >= fold);

    const firstWave = onScreen.map((card) => card.querySelector('img'));
    firstWave.forEach((img) => loadThumbnail(img, 'high'));

    return whenLoaded(firstWave, 1000).then(() => {
        if (thumbObserver === observer) later.forEach((card) => observer.observe(card));
    });
}

// Goes up on every open and close, so a slow photo that finishes after
// you've moved on to another one (or closed the lightbox) is ignored
let lightboxRequest = 0;

// Show a photo in the lightbox. The frame stays hidden (with a spinner if it's slow)
// until the new photo is ready, so the previous photo never shows first.
function showLightboxPhoto(imageSrc, title) {
    const lightbox = document.getElementById('lightbox');
    const request = ++lightboxRequest;

    lightbox.classList.add('active', 'loading');
    document.getElementById('lightboxTitle').textContent = title;
    document.body.style.overflow = 'hidden';

    // Load into a brand-new <img> and swap it in once it's ready. Changing the
    // src of the one on screen isn't safe: Firefox reports it ready while it's
    // still showing the previous photo.
    const img = new Image();
    img.alt = title;
    img.fetchPriority = 'high'; // ahead of any thumbnails still loading in the background
    img.src = imageSrc;
    img.decode()
        .catch(() => {}) // a photo that fails to load still shows its title, not an endless spinner
        .then(() => {
            if (request !== lightboxRequest) return;
            img.id = 'lightboxImg';
            img.addEventListener('contextmenu', (e) => e.preventDefault());
            document.getElementById('lightboxImg').replaceWith(img);
            lightbox.classList.remove('loading');
        });
}

// Open lightbox with medium-sized image
function openLightbox(imageSrc, title) {
    showLightboxPhoto(imageSrc, title);

    // Push state to history so back button can close lightbox
    history.pushState({ lightbox: true, imageSrc, title }, '');
}

// Close lightbox
function closeLightbox() {
    lightboxRequest++;
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Render photos to the grid
function renderPhotos(photosToRender, sortByDate = false, animationType = 'batch') {
    const grid = document.getElementById('photoGrid');
    grid.innerHTML = '';

    // Either sort by date or shuffle randomly
    const arranged = sortByDate
        ? [...photosToRender].sort((a, b) => new Date(b.date) - new Date(a.date)) // newest first
        : shuffleArray(photosToRender);

    const cards = [];

    // Staggered animation settings
    const totalAnimationTime = 400; // Total duration in ms
    const delayIncrement = animationType === 'stagger'
        ? totalAnimationTime / arranged.length
        : 0;

    // Create all cards
    arranged.forEach((photo, index) => {
        const card = createPhotoCard(photo);

        // Apply staggered animation class and delay for category animations
        if (animationType === 'stagger') {
            card.classList.add('stagger');
            card.style.transitionDelay = `${index * delayIncrement}ms`;
        } else {
            card.style.transitionDelay = '0ms';
        }

        cards.push(card);
        grid.appendChild(card);
    });

    // Force a reflow to ensure initial state is painted
    void grid.offsetHeight;

    const firstScreenLoaded = loadThumbnails(cards);

    if (animationType === 'batch') {
        // Batch animation: wait for the photos on the first screen (1s at most),
        // then fade every card in together. Any photo still loading fades in
        // over its placeholder when it arrives.
        firstScreenLoaded.then(() => {
            // Use double requestAnimationFrame to ensure browser has painted initial state
            // This fixes the animation issue with cached images on regular refresh
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    cards.forEach((card) => {
                        card.classList.add('loaded');
                    });
                });
            });
        });
    } else {
        // Staggered animation: trigger immediately with delays
        // Use double requestAnimationFrame to ensure initial state is painted
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                cards.forEach((card) => {
                    card.classList.add('loaded');
                });
            });
        });
    }
}

// Extract the series name (text before the first ", ")
function getSeriesName(title) {
    const idx = title.indexOf(', ');
    return idx !== -1 ? title.slice(0, idx) : title;
}

// Group photos by series, each group sorted newest-first, groups ordered by most recent photo
function groupPhotosBySeries(photosArray) {
    const groups = new Map();
    photosArray.forEach(photo => {
        const series = getSeriesName(photo.title);
        if (!groups.has(series)) groups.set(series, []);
        groups.get(series).push(photo);
    });
    groups.forEach(groupPhotos => {
        groupPhotos.sort((a, b) => new Date(b.date) - new Date(a.date));
    });
    return [...groups.entries()].sort((a, b) =>
        new Date(b[1][0].date) - new Date(a[1][0].date)
    );
}

// Render photos grouped by series — flat continuous grid, group name overlaid on first photo
function renderGroupedPhotos(photosToRender) {
    const grid = document.getElementById('photoGrid');
    grid.innerHTML = '';

    const groups = groupPhotosBySeries(photosToRender);
    const cards = [];
    const delayIncrement = 400 / Math.max(photosToRender.length, 1);
    let photoIndex = 0;

    groups.forEach(([seriesName, groupPhotos]) => {
        groupPhotos.forEach((photo, i) => {
            const card = createPhotoCard(photo);
            card.classList.add('stagger');
            card.style.transitionDelay = `${photoIndex * delayIncrement}ms`;

            if (i === 0) {
                const label = document.createElement('div');
                label.className = 'group-label';
                label.textContent = seriesName;
                card.appendChild(label);
            }

            cards.push(card);
            grid.appendChild(card);
            photoIndex++;
        });
    });

    void grid.offsetHeight;

    // Cards fly in straight away; each photo fades in over its placeholder as it arrives
    loadThumbnails(cards);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            cards.forEach(card => card.classList.add('loaded'));
        });
    });
}

// Filter photos by category
function filterPhotos(category) {
    if (category === 'all') {
        renderPhotos(photos, false, 'batch'); // random shuffle for "all", batch animation
    } else {
        const filtered = photos.filter(photo => photo.category === category);
        renderGroupedPhotos(filtered);
    }
}

// Header: shrinks once you scroll past it. It's position: fixed, so changing size never
// moves the page. (When it did, stopping just past the threshold made the page jump back
// above it, so the header kept flipping between sizes.)
function initHeader() {
    const header = document.querySelector('header');
    let fullHeight = 0;

    // Reserve the full-size header's height at the top of the page (body padding in
    // style.css). Measured from an unshrunk copy, so it's right even while the header
    // is compact or animating.
    function reserveSpace() {
        const probe = header.cloneNode(true);
        probe.classList.remove('compact');
        probe.setAttribute('aria-hidden', 'true');
        probe.style.visibility = 'hidden';
        header.after(probe);
        const height = probe.offsetHeight;
        probe.remove();

        if (height !== fullHeight) {
            fullHeight = height;
            document.documentElement.style.setProperty('--header-height', `${height}px`);
            update();
        }
    }

    // Shrink once past the full header, grow back only once well above that,
    // so small scroll movements around a single line can't flip it back and forth
    function update() {
        const y = window.scrollY;
        const compact = header.classList.contains('compact');
        if (!compact && y > fullHeight) {
            header.classList.add('compact');
        } else if (compact && y < fullHeight / 2) {
            header.classList.remove('compact');
        }
    }

    reserveSpace();
    window.addEventListener('scroll', update, { passive: true });
    // Measure again whenever the header changes size: the icons arriving from
    // Font Awesome (they add a row), or the title rewrapping on resize
    new ResizeObserver(reserveSpace).observe(header);
    // The title's own font can also change how it wraps
    document.fonts.ready.then(reserveSpace);
}

// Initialize the gallery
function init() {
    // Before rendering: the batch fade-in checks which photos are on the first screen
    initHeader();

    // Render all photos randomly on initial load
    renderPhotos(photos, false, 'batch');

    // Add event listeners to category filters
    const categoryFilters = document.querySelectorAll('.category-filter');
    const aboutLink = document.querySelector('.about-link');
    const webdevLink = document.querySelector('.webdev-link');
    const cvLink = document.querySelector('.cv-link');
    const photoGrid = document.getElementById('photoGrid');
    const aboutSection = document.getElementById('aboutSection');
    const webdevSection = document.getElementById('webdevSection');
    const cvSection = document.getElementById('cvSection');
    const gallery = document.querySelector('.gallery');

    // About/Webdev images fade in, and start loading when the pointer reaches
    // their link, so they're usually there by the time the section opens
    [[aboutLink, aboutSection], [webdevLink, webdevSection]].forEach(([link, section]) => {
        const imgs = section.querySelectorAll('img');
        imgs.forEach(fadeInWhenLoaded);
        link.addEventListener('pointerenter', () => {
            imgs.forEach((img) => preloadPhoto(img.src));
        }, { once: true });
    });

    function hideAllSections() {
        photoGrid.style.display = 'none';
        aboutSection.style.display = 'none';
        webdevSection.style.display = 'none';
        cvSection.style.display = 'none';
        gallery.classList.remove('cv-active');
        categoryFilters.forEach(f => f.classList.remove('active'));
        aboutLink.classList.remove('active');
        webdevLink.classList.remove('active');
        cvLink.classList.remove('active');
    }

    categoryFilters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            e.preventDefault();
            hideAllSections();
            filter.classList.add('active');
            photoGrid.style.display = '';
            const category = filter.dataset.category;
            filterPhotos(category);
        });
    });

    aboutLink.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllSections();
        aboutLink.classList.add('active');
        aboutSection.style.display = 'block';
    });

    webdevLink.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllSections();
        webdevLink.classList.add('active');
        webdevSection.style.display = 'block';
    });

    cvLink.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllSections();
        cvLink.classList.add('active');
        cvSection.style.display = 'block';
        gallery.classList.add('cv-active');
    });

    // Add lightbox close listeners
    const lightbox = document.getElementById('lightbox');
    lightbox.addEventListener('click', (e) => {
        // Close when clicking on the lightbox background (not the image)
        if (e.target === lightbox) {
            history.back();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const lightbox = document.getElementById('lightbox');
            if (lightbox.classList.contains('active')) {
                history.back();
            }
        }
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
        const lightbox = document.getElementById('lightbox');

        if (e.state && e.state.lightbox) {
            // Forward button pressed - reopen lightbox
            showLightboxPhoto(e.state.imageSrc, e.state.title);
        } else {
            // Back button pressed or no lightbox state - close lightbox
            if (lightbox.classList.contains('active')) {
                closeLightbox();
            }
        }
    });
}

// Run on page load
document.addEventListener('DOMContentLoaded', init);
