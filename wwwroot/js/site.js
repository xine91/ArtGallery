// ===== Theme Toggle =====
const themeBtn = document.getElementById('theme-btn');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeBtn?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ===== Mobile Menu =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const nav = document.querySelector('.nav');

mobileMenuBtn?.addEventListener('click', () => {
    nav?.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// ===== Cart Functionality =====
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
    }

    addItem(id) {
        const existingItem = this.items.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push({ id, quantity: 1 });
        }
        this.save();
        this.showNotification('Added to cart!');
    }

    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.save();
    }

    getItems() {
        return this.items;
    }

    getTotal() {
        return this.items.reduce((total, item) => {
            const painting = this.getPaintingById(item.id);
            return total + (painting?.price || 0) * item.quantity;
        }, 0);
    }

    clear() {
        this.items = [];
        this.save();
    }

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    updateCartCount() {
        const countElement = document.getElementById('cart-count');
        if (countElement) {
            const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
            countElement.textContent = count;
            countElement.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    getPaintingById(id) {
        // Mock data - in real app this would fetch from server
        const paintings = {
            1: { id: 1, title: 'Рассвет над морем', price: 45000, image: '/images/paintings/lighthouse.jpg' },
            2: { id: 2, title: 'Горный пейзаж', price: 55000, image: '/images/paintings/mountains.jpg' },
            3: { id: 3, title: 'Экспрессивный пейзаж', price: 75000, image: '/images/paintings/field.jpg' },
            4: { id: 4, title: 'Лошадь в горах', price: 35000, image: '/images/paintings/horse.jpg' },
            5: { id: 5, title: 'Цветочный натюрморт', price: 28000, image: '/images/paintings/twoEating.jpg' },
            6: { id: 6, title: 'Одесский пляж', price: 42000, image: '/images/paintings/Beach.jpg' },
            7: { id: 7, title: 'Ромашковая долина', price: 65000, image: '/images/paintings/flowerField.jpg' },
            8: { id: 8, title: 'Сокрытая река', price: 38000, image: '/images/paintings/river.jpg' },
            9: { id: 9, title: 'Синий карп', price: 40000, image: '/images/paintings/blueCarp.jpg' },
            10: { id: 10, title: 'Бык в лесу', price: 40000, image: '/images/paintings/bovidinWoods.jpg' },
            11: { id: 11, title: 'Стадо на пастбище', price: 40000, image: '/images/paintings/cattleFamily.jpg' },
            12: { id: 12, title: 'Устье реки', price: 40000, image: '/images/paintings/estuary.jpg' },
            13: { id: 13, title: 'Лошадь у озера Кимзее', price: 40000, image: '/images/paintings/horseChiemsee.jpg' },
            14: { id: 14, title: 'Лошадь на фоне гор', price: 40000, image: '/images/paintings/horseMountainLandscape.jpg' },
            15: { id: 15, title: 'Табун лошадей', price: 40000, image: '/images/paintings/horses.jpg' },
            16: { id: 16, title: 'Поезд «Гипноз»', price: 40000, image: '/images/paintings/hypnosityTrain.JPG' },
            17: { id: 17, title: 'Этюд I', price: 40000, image: '/images/paintings/IMG_0876.jpg' },
            18: { id: 18, title: 'Этюд II', price: 40000, image: '/images/paintings/IMG_0879.jpg' },
            19: { id: 19, title: 'Этюд III', price: 40000, image: '/images/paintings/IMG_0881.jpg' },
            20: { id: 20, title: 'Пара птиц', price: 40000, image: '/images/paintings/pair.jpg' },
            21: { id: 21, title: 'Этюд V', price: 40000, image: '/images/paintings/IMG_0884.jpg' },
            22: { id: 22, title: 'Котёнок', price: 40000, image: '/images/paintings/Kitty.JPG' },
            23: { id: 23, title: 'Озеро Кёнигсзее', price: 40000, image: '/images/paintings/königsee.jpg' },
            24: { id: 24, title: 'Паром «Людвиг»', price: 40000, image: '/images/paintings/Ludwig-Ferry.jpg' },
            25: { id: 25, title: 'Одесский пляж', price: 40000, image: '/images/paintings/odessaBeach.jpg' },
            26: { id: 26, title: 'Одесский дворик', price: 40000, image: '/images/paintings/odessaYard.jpg' },
            27: { id: 27, title: 'Красный карп', price: 40000, image: '/images/paintings/redCarp.jpg' },
            28: { id: 28, title: 'Одинокий парусник', price: 40000, image: '/images/paintings/singleVessel.jpg' },
            29: { id: 29, title: 'Пейзаж Юберзее', price: 40000, image: '/images/paintings/überseeLandscape.PNG' },
            30: { id: 30, title: 'Лодки у Фрауэнинзель', price: 40000, image: '/images/paintings/vesselsFraueninsel.JPG' },
            31: { id: 31, title: 'Лодки у Херренинзель', price: 40000, image: '/images/paintings/vesselsHerreninsel.jpg' },
            32: { id: 32, title: 'Лодки на фоне Кампенванда', price: 40000, image: '/images/paintings/vesselsKampenwand.jpg' },
            33: { id: 33, title: 'Вейкбординг I', price: 40000, image: '/images/paintings/wakeboarding1.jpg' },
            34: { id: 34, title: 'Вейкбординг II', price: 40000, image: '/images/paintings/wakeboarding2.jpg' },
            35: { id: 35, title: 'Вейкбординг за катером', price: 40000, image: '/images/paintings/wakeboardingWithBoat.jpg' }
        };
        return paintings[id];
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 15px 25px;
            border-radius: var(--border-radius);
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

const cart = new Cart();

// Add to cart buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        cart.addItem(id);
    });
});

// Render cart page
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    const emptyCart = document.getElementById('empty-cart');
    const totalAmount = document.getElementById('total-amount');

    if (!cartItems) return;

    const items = cart.getItems();

    if (items.length === 0) {
        emptyCart.style.display = 'block';
        cartItems.style.display = 'none';
        cartSummary.style.display = 'none';
        return;
    }

    emptyCart.style.display = 'none';
    cartItems.style.display = 'block';
    cartSummary.style.display = 'block';

    cartItems.innerHTML = items.map(item => {
        const painting = cart.getPaintingById(item.id);
        if (!painting) return '';
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${painting.image}" alt="${painting.title}" onerror="this.src='/images/placeholder.jpg'" />
                </div>
                <div class="cart-item-info">
                    <h3 class="cart-item-title">${painting.title}</h3>
                    <p class="cart-item-price">${painting.price.toLocaleString()} ₽</p>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
        `;
    }).join('');

    totalAmount.textContent = `${cart.getTotal().toLocaleString()} ₽`;
}

function removeFromCart(id) {
    cart.removeItem(id);
    renderCart();
}

// ===== Animations CSS (injected) =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const selector = this.getAttribute('href');
        if (!selector || selector === '#') return;
        const target = document.querySelector(selector);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Form validation feedback =====
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            this.classList.add('filled');
        } else {
            this.classList.remove('filled');
        }
    });
});

// ===== Image lazy loading =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
