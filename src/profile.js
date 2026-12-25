const header = document.querySelector('.site-header');
let previousScroll = Math.max(0, window.scrollY);

const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
};

updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(header);

window.addEventListener('scroll', () => {
    const currentScroll = Math.max(0, window.scrollY);
    const distance = currentScroll - previousScroll;

    if (currentScroll <= header.offsetHeight) {
        header.classList.remove('is-hidden');
    } else if (Math.abs(distance) >= 4) {
        header.classList.toggle('is-hidden', distance > 0);
    } else {
        return;
    }

    previousScroll = currentScroll;
}, { passive: true });

window.addEventListener('hashchange', () => {
    previousScroll = Math.max(0, window.scrollY);
    header.classList.remove('is-hidden');
});
