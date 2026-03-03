document.addEventListener('DOMContentLoaded', () => {
    
    // Abstract local image paths based on generation
    const iphoneImg = 'file:///C:/Users/Kashif/.gemini/antigravity/brain/4044f8b3-40ed-4092-826d-dddde2617452/iphone_mockup_1772554556235.png';
    const samsungImg = 'file:///C:/Users/Kashif/.gemini/antigravity/brain/4044f8b3-40ed-4092-826d-dddde2617452/samsung_mockup_1772554572578.png';
    const gamingImg = 'file:///C:/Users/Kashif/.gemini/antigravity/brain/4044f8b3-40ed-4092-826d-dddde2617452/gaming_phone_mockup_1772554589321.png';

    const products = [
        {
            id: 1,
            name: 'iPhone 15 Pro Max',
            brand: 'Apple',
            price: 'Rs. 450,000',
            image: iphoneImg,
            category: 'Apple'
        },
        {
            id: 2,
            name: 'Samsung Galaxy S24 Ultra',
            brand: 'Samsung',
            price: 'Rs. 410,000',
            image: samsungImg,
            category: 'Samsung'
        },
        {
            id: 3,
            name: 'Vivo X100 Pro',
            brand: 'Vivo',
            price: 'Rs. 250,000',
            image: gamingImg, // Reusing generated assets for variety
            category: 'Vivo'
        },
        {
            id: 4,
            name: 'Oppo Find X7 Ultra',
            brand: 'Oppo',
            price: 'Rs. 280,000',
            image: gamingImg,
            category: 'Oppo'
        },
        {
            id: 5,
            name: 'Infinix Note 40 Pro',
            brand: 'Infinix',
            price: 'Rs. 75,000',
            image: gamingImg,
            category: 'Infinix'
        },
        {
            id: 6,
            name: 'iPhone 14 Plus',
            brand: 'Apple',
            price: 'Rs. 320,000',
            image: iphoneImg,
            category: 'Apple'
        },
        {
            id: 7,
            name: 'Samsung Galaxy A55',
            brand: 'Samsung',
            price: 'Rs. 135,000',
            image: samsungImg,
            category: 'Samsung'
        },
        {
            id: 8,
            name: 'Tecno Camon 30 Premier',
            brand: 'Tecno',
            price: 'Rs. 85,000',
            image: gamingImg,
            category: 'Tecno'
        }
    ];

    const productsGrid = document.getElementById('products-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function renderProducts(productsToRender) {
        productsGrid.innerHTML = '';
        
        productsToRender.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card glass-panel';
            // Stagger animation delay
            card.style.animation = `fadeInUp 0.5s ease forwards ${(index * 0.1)}s`;
            card.style.opacity = '0';
            
            card.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
                </div>
                <div class="product-info">
                    <p class="product-brand">${product.brand}</p>
                    <h4 class="product-name">${product.name}</h4>
                    <p class="product-price">${product.price}</p>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }

    // Add keyframes dynamically for stagger animation
    const styleSheet = document.createElement('style');
    styleSheet.innerHTML = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(styleSheet);

    // Initial Render
    renderProducts(products);

    // Filtering Logic
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to clicked
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            if (filterValue === 'All') {
                renderProducts(products);
            } else {
                const filtered = products.filter(product => product.category === filterValue);
                renderProducts(filtered);
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
