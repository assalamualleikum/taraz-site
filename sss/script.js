document.addEventListener('DOMContentLoaded', function() {

    // ===============================================
    // 1. АВТОМАТИЧЕСКИЙ ТАЙМЕР POPUP (9 секунд)
    // ===============================================
    const modal = document.getElementById('timer-modal');
    const closeBtn = document.querySelector('.close-btn');
    const timerDisplay = document.getElementById('countdown-timer');
    const modalCta = document.getElementById('modal-cta');
    let count = 9;

    // Функция отсчета времени
    const countdown = setInterval(() => {
        if (count > 0) {
            timerDisplay.textContent = count;
            count--;
        } else {
            clearInterval(countdown);
            modal.style.display = "block"; // Показываем модалку
        }
    }, 1000);

    // Закрытие модалки по кнопке X
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Показ модалки при клике на любую часть страницы (кроме модалки)
    document.body.addEventListener('click', (e) => {
        // Убедиться, что модалка еще не показана
        if (modal.style.display !== "block") {
             // Простой триггер для демонстрации: показать через 5 секунд
            setTimeout(() => {
                modal.style.display = "block";
            }, 5000); 
        }
    });

    // Логика CTA после клика в модалке
    modalCta.addEventListener('click', () => {
        alert("🔥 Спасибо! Мы перенаправили вас в WhatsApp. Мы готовы начать расчёт!");
        // Здесь можно добавить реальный код перенаправления в WhatsApp
    });


    // ===============================================
    // 2. ЛОГИКА КОРЗИНКИ (КАЛЬКУЛЯТОР)
    // ===============================================
    const calculateButton = document.getElementById('calculate-button');
    const lossAreaInput = document.getElementById('loss-area');

    calculateButton.addEventListener('click', function() {
        const area = parseFloat(lossAreaInput.value);
        let loss = 0;

        if (isNaN(area) || area <= 0) {
            alert("Пожалуйста, введите корректный объем рынка.");
            return;
        }

        // Ваша бизнес-логика для расчета потерь (Это магическая формула!)
        // Пример: 1% потеря из-за неэффективности * 10,000,000 = 100,000
        loss = area * 0.015; 

        alert(`🔥 По нашим расчетам, в текущей системе вы теряете приблизительно ${Math.round(loss).toLocaleString('ru-RU')} ТНГ только из-за "мертвого времени". Это то, что мы исправим.`);
    });
});
