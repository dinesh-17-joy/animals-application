// Image Data with LoremFlickr Categories
const images = [
    { id: 1, category: 'cat', title: 'Curious Tabby', url: 'https://loremflickr.com/600/400/cat?lock=1' },
    { id: 2, category: 'dog', title: 'Golden Retriever', url: 'https://loremflickr.com/600/400/dog?lock=2' },
    { id: 3, category: 'bird', title: 'Blue Jay', url: 'https://loremflickr.com/600/400/bird?lock=3' },
    { id: 4, category: 'cat', title: 'Sleeping Kitten', url: 'https://loremflickr.com/600/400/cat?lock=4' },
    { id: 5, category: 'dog', title: 'Pug Life', url: 'https://loremflickr.com/600/400/dog?lock=5' },
    { id: 6, category: 'bird', title: 'Eagle Eye', url: 'https://loremflickr.com/600/400/bird?lock=6' },
    { id: 7, category: 'cat', title: 'Fierce Hunter', url: 'https://loremflickr.com/600/400/cat?lock=7' },
    { id: 8, category: 'dog', title: 'Happy Husky', url: 'https://loremflickr.com/600/400/dog?lock=8' },
    { id: 9, category: 'bird', title: 'Parrot Talk', url: 'https://loremflickr.com/600/400/bird?lock=9' },
    { id: 10, category: 'cat', title: 'Garden Explorer', url: 'https://loremflickr.com/600/400/cat?lock=10' },
    { id: 11, category: 'dog', title: 'Beach Day', url: 'https://loremflickr.com/600/400/dog?lock=11' },
    { id: 12, category: 'bird', title: 'Owl Watch', url: 'https://loremflickr.com/600/400/bird?lock=12' },
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-btn');

// Initial Render
renderGallery('all');

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        renderGallery(filter);
    });
});

// Render Function
function renderGallery(filter) {
    // Clear Grid
    galleryGrid.innerHTML = '';

    // Filter Items
    const filteredImages = filter === 'all'
        ? images
        : images.filter(img => img.category === filter);

    // Create Elements with Animation
    filteredImages.forEach((img, index) => {
        const card = document.createElement('div');
        card.classList.add('photo-card');
        card.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;

        card.innerHTML = `
            <img src="${img.url}" alt="${img.title}" loading="lazy">
            <div class="photo-info">
                <h3>${img.title}</h3>
                <p>#${img.category}</p>
            </div>
        `;

        // Modal Event
        card.addEventListener('click', () => openModal(img));

        galleryGrid.appendChild(card);
    });
}

// Lightbox Logic
function openModal(img) {
    lightboxImg.src = img.url;
    lightbox.classList.add('active');
}

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// Add keyframes for fade in
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleSheet);
