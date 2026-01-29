// السحب عند الضغط على عناصر القائمة
const navLinks = document.querySelectorAll('#navbar ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        navLinks.forEach(l => l.parentElement.classList.remove('active'));
        this.parentElement.classList.add('active');
    });
});

// زر التبديل للوضع الليلي مع أيقونات Bootstrap
const toggleBtn = document.createElement('button');
toggleBtn.id = 'dark-mode-toggle';
document.body.prepend(toggleBtn); // إضافة الزر في أعلى الصفحة

// قراءة الوضع المخزن مسبقاً
const darkModeStored = localStorage.getItem('darkMode') === 'true';
document.body.classList.toggle('dark-mode', darkModeStored);
toggleBtn.innerHTML = `<i class="${darkModeStored ? 'bi bi-sun-fill' : 'bi bi-moon-fill'}"></i>`;

// عند الضغط على الزر لتغيير الوضع
toggleBtn.addEventListener('click', () => {
    const darkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', darkMode);
    toggleBtn.innerHTML = `<i class="${darkMode ? 'bi bi-sun-fill' : 'bi bi-moon-fill'}"></i>`;
});
