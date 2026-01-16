const container = document.querySelector('.container');

container.addEventListener('wheel', (e) => {
    if (e.deltaY !== 0) {
        e.preventDefault();
        // 부드러운 스크롤 효과를 위해 deltaY 값을 그대로 사용하거나 배수를 조절
        container.scrollLeft += e.deltaY * 1.5;
    }
}, { passive: false });