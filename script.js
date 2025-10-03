const container = document.querySelector('.crd');
const btnPrev = document.getElementById('btnki');
const btnNext = document.getElementById('btnka');

btnNext.addEventListener('click', () => {
    container.scrollBy({
        left: 350, 
        behavior: 'smooth'
    });
});

btnPrev.addEventListener('click', () => {
    container.scrollBy({
        left: -350,
        behavior: 'smooth'
    });
});