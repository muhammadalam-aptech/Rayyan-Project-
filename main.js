document.addEventListener('DOMContentLoaded', function () {

    /* NAVBAR SCROLL KELLIYE */
    const navbar = document.getElementById('mainNav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    /* SMOOTH SCROLL KA PART */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id === '#') return;

            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* YE LIGHTBOX KA HAI */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img && lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
            }
        });
    });

    if (lightbox && lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        lightbox.addEventListener('click', e => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }

    /* MAP */
    if (document.getElementById('map')) {
        initMap();
    }

    /* TABS KA */
    const tabButtons = document.querySelectorAll('[data-tab]');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tab = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            document.querySelectorAll('.tab-content').forEach(content => {
                content.style.display = content.id === tab ? 'block' : 'none';
            });
        });
    });

    /*  FILTER KA PART */
    const filterButtons = document.querySelectorAll('[data-filter]');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove('btn-dark');
                btn.classList.add('btn-outline-secondary');
            });

            button.classList.add('btn-dark');
            button.classList.remove('btn-outline-secondary');

            document.querySelectorAll('.filterable-item').forEach(item => {
                item.classList.toggle(
                    'd-none',
                    !(filter === 'all' || item.dataset.category === filter)
                );
            });
        });
    });

    /*  RECORD CARD COLORS KELIYE */
    document.querySelectorAll('.record-card').forEach(card => {
        const color = card.dataset.color;
        if (color) {
            card.style.setProperty('--highlight-color', color);
        }
    });

    /* YEH IMAGE MODAL */
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            const modalImg = document.getElementById('modalImage');
            const modalEl = document.getElementById('imageModal');

            if (modalImg && modalEl) {
                modalImg.src = img.src;
                new bootstrap.Modal(modalEl).show();
            }
        });
    });

});

/* LIKE MAP KA FUNCTION ISME HR ORGANIZATION KI LOCATION HAI */
function initMap() {
    const map = L.map('map').setView([30, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const organizations = [
        {
            name: "Alpine Club of Great Britain",
            location: "London, United Kingdom",
            lat: 51.5074,
            lng: -0.1278,
            type: "club",
            website: "https://www.alpine-club.org.uk"
        },
        {
            name: "American Alpine Club",
            location: "Golden, Colorado, USA",
            lat: 39.7555,
            lng: -105.2211,
            type: "federation",
            website: "https://americanalpineclub.org"
        },
        {
            name: "Himalayan Mountaineering Institute",
            location: "Darjeeling, India",
            lat: 27.036,
            lng: 88.2627,
            type: "training_center",
            website: "https://himalayanmountaineeringinstitute.com"
        },
        {
            name: "Nepal Mountaineering Association",
            location: "Kathmandu, Nepal",
            lat: 27.7172,
            lng: 85.324,
            type: "federation",
            website: "https://nepalmountaineering.org"
        }
    ];

    organizations.forEach(org => {
        const marker = L.marker([org.lat, org.lng]).addTo(map);

        marker.bindPopup(`
            <div style="min-width:200px">
                <h6 class="mb-1">${org.name}</h6>
                <p class="small text-muted mb-2">${org.location}</p>
                <span class="badge bg-secondary">${org.type.replace('_', ' ')}</span>
                <br>
                <a href="${org.website}" target="_blank" class="small">Visit Website</a>
            </div>
        `);

        marker.on('click', () => updateOrgSidebar(org));
    });
}

/*  SIDEBAR KA PART */
function updateOrgSidebar(org) {
    const sidebar = document.getElementById('org-sidebar');
    if (!sidebar) return;

    sidebar.innerHTML = `
        <span class="badge bg-secondary mb-2">${org.type.replace('_', ' ')}</span>
        <h5>${org.name}</h5>
        <p class="text-muted">${org.location}</p>
        <a href="${org.website}" target="_blank" class="btn btn-warning w-100">
            Visit Website
        </a>
    `;
}

/* YEH VIDEO MODAL */
function openVideoModal(videoUrl) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');

    if (modal && iframe) {
        iframe.src = videoUrl;
        new bootstrap.Modal(modal).show();
    }
}

document.addEventListener('hidden.bs.modal', e => {
    if (e.target.id === 'videoModal') {
        document.getElementById('videoFrame').src = '';
    }
});