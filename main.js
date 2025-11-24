document.addEventListener('DOMContentLoaded', function () {
    if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname);
        window.scrollTo(0, 0);
    }
    const infoBoxes = document.querySelectorAll('.info-box');

    infoBoxes.forEach(infoBox => {
        const tabButtons = infoBox.querySelectorAll('.tab-button');
        const tabPanes = infoBox.querySelectorAll('.tab-pane');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');

                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                });
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                });
                button.classList.add('active');

                const targetPane = infoBox.querySelector(`#content-${tabId}`);
                if (targetPane) {
                    targetPane.classList.add('active');

                    if (tabId === 'recs') {
                        initializeCarousel(targetPane);
                    }
                }
            });
        });

        const activePane = infoBox.querySelector('.tab-pane.active');
        if (activePane && activePane.id.endsWith('-recs')) {
            initializeCarousel(activePane);
        }
    });

    function initializeCarousel(containerElement) {
        const slidesWrapper = containerElement.querySelector('.slides-wrapper');
        const carouselButtons = containerElement.querySelectorAll('.arrow');

        if (!slidesWrapper || slidesWrapper.dataset.initialized) {
            return;
        }

        slidesWrapper.dataset.initialized = 'true';

        carouselButtons.forEach(button => {
            button.addEventListener('click', () => {
                const direction = button.getAttribute('data-direction');
                const currentSlide = slidesWrapper.querySelector('.slide.active');
                const slides = slidesWrapper.querySelectorAll('.slide');

                let currentIndex = Array.from(slides).indexOf(currentSlide);
                let newIndex;

                if (direction === 'next') {
                    newIndex = (currentIndex + 1) % slides.length;
                } else if (direction === 'prev') {
                    newIndex = (currentIndex - 1 + slides.length) % slides.length;
                }

                if (currentSlide) currentSlide.classList.remove('active');

                if (slides.length > 0) {
                    slides[newIndex].classList.add('active');
                }
            });
        });
    }
});

