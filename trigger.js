const container = document.querySelector('.container');

container.addEventListener('mouseover', () => {
    container.style.backgroundColor = '#b47fab';
});

container.addEventListener('mouseout', () => {
    container.style.backgroundColor = '';
});
container.addEventListener('click', () => {
    window.location.href = 'registration.html';
});