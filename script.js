
const items = document.querySelectorAll('.progress-items span');

const sections = [
    document.querySelector('.hero'),
    ...document.querySelectorAll('.info-item'),
    document.querySelector('footer')
];

const fill = document.querySelector('.progress-fill');

// Проверяем соответствие пунктов и секций
console.log(items.length, sections.length);

// Переход по клику
items.forEach((item, index) => {
    item.addEventListener('click', () => {
        sections[index].scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Отслеживание прокрутки
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const index = sections.indexOf(entry.target);

            items.forEach(item => {
                item.classList.remove('active');
            });

            items[index].classList.add('active');

            const progress = (index / (items.length - 1)) * 100;

            fill.style.height = `${progress}%`;
        }
    });
}, {
    threshold: 0.5
});

sections.forEach(section => {
    observer.observe(section);
});