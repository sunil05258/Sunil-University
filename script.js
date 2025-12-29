// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md', 'bg-white/95');
        navbar.classList.remove('bg-white/80');
    } else {
        navbar.classList.remove('shadow-md', 'bg-white/95');
        navbar.classList.add('bg-white/80');
    }
});

// Smooth scroll for anchor links (if not supported natively by scroll-smooth class)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if (!menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
            }
        }
    });
});

// Fetch News Data
async function fetchNews() {
    const grid = document.getElementById('news-grid');
    if (!grid) return;

    try {
        // Simulating a delay to show loading state
        // In a real app, you would fetch from your actual API endpoint
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
        const data = await response.json();

        // Clear loading state
        grid.innerHTML = '';

        const images = [
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=600&q=80'
        ];

        data.forEach((item, index) => {
            const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

            const card = document.createElement('div');
            card.className = 'bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border border-gray-100';
            card.innerHTML = `
                <div class="h-56 overflow-hidden relative">
                    <img src="${images[index]}" alt="News Image" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
                    <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm">
                        NEWS
                    </div>
                </div>
                <div class="p-8">
                    <div class="flex items-center text-sm text-gray-500 mb-4">
                        <i data-lucide="calendar" class="w-4 h-4 mr-2"></i>
                        ${date}
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
                        ${item.title.charAt(0).toUpperCase() + item.title.slice(1)}
                    </h3>
                    <p class="text-gray-600 leading-relaxed line-clamp-3 mb-6">
                        ${item.body}
                    </p>
                    <a href="#" class="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
                        Read full story <i data-lucide="arrow-right" class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"></i>
                    </a>
                </div>
            `;
            grid.appendChild(card);
        });

        // Re-initialize icons for the new elements
        if (window.lucide) {
            window.lucide.createIcons();
        }

    } catch (error) {
        console.error('Error fetching news:', error);
        grid.innerHTML = `
            <div class="col-span-3 text-center py-12">
                <p class="text-red-500">Failed to load news. Please try again later.</p>
            </div>
        `;
    }
}

// Initialize news fetch
fetchNews();
