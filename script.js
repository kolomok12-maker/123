// Динамическая смена мотивационных цитат
const quotes = [
    "Виктория, ты сильнее любых испытаний! 💪",
    "Твоя улыбка - это ульта, улыбнешься - и Я отлечу на респу! ✨",
    "Ты чемпион жизни, и твоя победа неизбежна! 🏆",
    "Твоя красота освещает даже самые темные кусты на карте! 🌟",
    "Ты вдохновляешь всех вокруг своей силой духа! 🔥",
    "Каждый день с тобой - это новые приколдесные приколы! 🌈",
    "Ты настоящая героиня своей собственной катки! 👑",
    "Твоя энергия может зарядить целую вселенную! ⚡"
];

let currentQuoteIndex = 0;
const quoteElements = document.querySelectorAll('.quote');

function showNextQuote() {
    // Скрываем текущую цитату
    quoteElements.forEach(quote => quote.classList.remove('active'));
    
    // Показываем следующую цитату
    setTimeout(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        
        // Обновляем текст всех цитат
        quoteElements.forEach((quote, index) => {
            const quoteIndex = (currentQuoteIndex + index) % quotes.length;
            quote.querySelector('p').textContent = quotes[quoteIndex];
        });
        
        // Показываем активную цитату
        quoteElements[0].classList.add('active');
    }, 250);
}

// Запускаем смену цитат каждые 4 секунды
setInterval(showNextQuote, 4000);

// Добавляем интерактивность к карточкам
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Добавляем случайный эффект при наведении
        const randomRotation = (Math.random() - 0.5) * 10;
        card.style.transform = `translateY(-10px) rotate(${randomRotation}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// Анимация достижений при скролле
const achievements = document.querySelectorAll('.achievement');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const achievementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'achievementUnlock 0.8s ease-out forwards';
            entry.target.style.transform = 'scale(1)';
        }
    });
}, observerOptions);

achievements.forEach(achievement => {
    achievement.style.transform = 'scale(0.8)';
    achievement.style.opacity = '0.5';
    achievementObserver.observe(achievement);
});

// Добавляем CSS анимацию для разблокировки достижений
const style = document.createElement('style');
style.textContent = `
    @keyframes achievementUnlock {
        0% {
            transform: scale(0.8);
            opacity: 0.5;
        }
        50% {
            transform: scale(1.1);
            opacity: 1;
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Интерактивные частицы при клике
document.addEventListener('click', (e) => {
    createClickEffect(e.clientX, e.clientY);
});

function createClickEffect(x, y) {
    const colors = ['#ff77c6', '#77dbff', '#c677ff', '#ffd700'];
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        particle.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 6;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let posX = x;
        let posY = y;
        let opacity = 1;
        
        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02;
            opacity -= 0.02;
            
            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(particle);
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Добавляем эффект параллакса для фона
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.cosmic-bg');
    const speed = scrolled * 0.5;
    
    parallax.style.transform = `translateY(${speed}px)`;
});

// Добавляем пульсацию к магическому кругу при загрузке
window.addEventListener('load', () => {
    const magicCircle = document.querySelector('.magic-circle');
    
    setTimeout(() => {
        magicCircle.style.animation += ', magicPulse 4s ease-in-out infinite';
    }, 2000);
});

// Добавляем CSS для магической пульсации
const magicStyle = document.createElement('style');
magicStyle.textContent = `
    @keyframes magicPulse {
        0%, 100% {
            filter: brightness(1) saturate(1);
        }
        50% {
            filter: brightness(1.3) saturate(1.5);
        }
    }
`;
document.head.appendChild(magicStyle);

// Случайные мерцающие звезды
function createRandomStars() {
    const star = document.createElement('div');
    star.style.position = 'fixed';
    star.style.width = '2px';
    star.style.height = '2px';
    star.style.backgroundColor = '#fff';
    star.style.borderRadius = '50%';
    star.style.left = Math.random() * window.innerWidth + 'px';
    star.style.top = Math.random() * window.innerHeight + 'px';
    star.style.pointerEvents = 'none';
    star.style.zIndex = '-1';
    star.style.animation = 'twinkle 2s ease-in-out infinite';
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        if (document.body.contains(star)) {
            document.body.removeChild(star);
        }
    }, 4000);
}

// Добавляем CSS для мерцания звезд
const starStyle = document.createElement('style');
starStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
    }
`;
document.head.appendChild(starStyle);

// Создаем звезды каждые 3 секунды
setInterval(createRandomStars, 3000);

// Добавляем эффект печатания для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Запускаем эффект печатания при загрузке
window.addEventListener('load', () => {
    const subtitle = document.querySelector('.subtitle');
    setTimeout(() => {
        typeWriter(subtitle, 'Легендарная Героиня', 150);
    }, 3000);
});


console.log('🌟 Сайт поддержки для Виктории загружен! Ты потрясающая! 🌟');
