// Initialize Swiper with 3D Coverflow Effect
document.addEventListener('DOMContentLoaded', () => {
    const swiper = new Swiper('.mySwiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        coverflowEffect: {
            rotate: 20, // Slide rotate in degrees
            stretch: 0, // Stretch space between slides (in px)
            depth: 200, // Depth offset in px (z-axis)
            modifier: 1, // Effect multiplier
            slideShadows: true, // Enables slides shadows
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        keyboard: {
            enabled: true,
        },
        mousewheel: {
            thresholdDelta: 70,
        },
    });

    // Add keyboard interaction instructions dynamically (Optional)
    console.log("Swiper Initialized. Use Left/Right arrows or drag to navigate.");
});
