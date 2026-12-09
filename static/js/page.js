const rail = document.querySelector('.figure-rail');
document.querySelectorAll('.gallery-arrow').forEach((button) => {
  button.addEventListener('click', () => {
    if (!rail) return;
    const direction = Number(button.dataset.direction);
    rail.scrollBy({ left: direction * rail.clientWidth, behavior: 'smooth' });
  });
});
