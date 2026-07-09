document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.querySelector('.header__toggle');
    const navMenu = document.querySelector('.header__nav');
    const navLinks = document.querySelectorAll('.header__link');

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            toggleBtn.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                toggleBtn.classList.remove('active');
            });
        });

        document.addEventListener('click', (event) => {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = toggleBtn.contains(event.target);

            if (!isClickInsideMenu && !isClickOnToggle) {
                navMenu.classList.remove('active');
                toggleBtn.classList.remove('active');
            }
        });
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    const emptyBox = document.querySelector('.portfolio__empty');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.dataset.filter;

            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            let visibleCount = 0;

            portfolioItems.forEach(item => {
                const itemCategory = item.dataset.category;
                const shouldShow = filterValue === 'all' || itemCategory === filterValue;

                if (shouldShow) {
                    visibleCount++;
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });

            if (emptyBox) {
                emptyBox.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    });
});
