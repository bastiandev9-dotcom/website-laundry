window.onload = function () {

    if (!location.pathname.endsWith("index.html") && location.pathname !== "/") {
        return;
    }

    const hour = new Date().getHours();
    let greeting = "";

    if (hour >= 5 && hour <= 11) {
        greeting = "Selamat Pagi";
    } else if (hour >= 12 && hour <= 14) {
        greeting = "Selamat Siang";
    } else if (hour >= 15 && hour <= 17) {
        greeting = "Selamat Sore";
    } else {
        greeting = "Selamat Malam";
    }

    document.getElementById("alert-text").textContent =
        `${greeting}, selamat datang di LaundryQu!`;

    document.getElementById("greeting-alert").style.display = "block";
};

function closeAlert() {
    document.getElementById("greeting-alert").style.display = "none";
}

document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});


setInterval(() => {
    const el = document.getElementById('live-count');
    const newVal = Math.floor(Math.random() * 9) + 14; 
    el.textContent = newVal;
}, 3000);

    document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        }
    });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
});