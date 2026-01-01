// Создаем "наблюдателя"
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Если элемент вошел в зону видимости
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); // Включаем анимацию
        } else {
            // Если хочешь, чтобы при скролле ВВЕРХ они снова исчезали, 
            // расскомментируй строчку ниже:
            // entry.target.classList.remove('active');
        }
    });
}, {
    threshold: 0.25 // Сработает, когда четверть блока появится на экране
});

// Говорим скрипту следить за всеми нашими карточками
document.querySelectorAll('.moment').forEach(m => observer.observe(m));
function playMagic() {
    // Добавим небольшую задержку для эффекта или сразу перейдем
    window.location.href = "gallery.html";
}
// Функция для открытия фото
// Ждем, пока вся страница загрузится
document.addEventListener('DOMContentLoaded', () => {

    // Находим модальное окно и элементы внутри него
    const modal = document.getElementById("photo-modal");
    const fullImg = document.getElementById("full-img");

    // Если мы на странице галереи, где есть эти элементы
    if (modal && fullImg) {
        // Следим за всеми кликами на странице
        document.addEventListener('click', (e) => {
            // Если кликнули именно по картинке внутри .gallery-item
            if (e.target.closest('.gallery-item img')) {
                const clickedImg = e.target;
                modal.style.display = "flex";
                fullImg.src = clickedImg.src;
            }
        });
    }
});

// Функция закрытия (оставь как была)
function closePhoto() {
    const modal = document.getElementById("photo-modal");
    if (modal) modal.style.display = "none";
}

// Функция для закрытия
function closePhoto() {
    document.getElementById("photo-modal").style.display = "none";
}
// Функция открытия
document.querySelectorAll('.gallery-item img').forEach(image => {
    image.onclick = () => {
        document.getElementById('photo-modal').style.display = 'flex';
        document.getElementById('full-img').src = image.getAttribute('src');
    }
});

// Функция закрытия
function closePhoto() {
    document.getElementById('photo-modal').style.display = 'none';
}

// Закрытие по кнопке Esc
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closePhoto();
});