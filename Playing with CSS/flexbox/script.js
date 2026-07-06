// Small JS to enhance keyboard focus for cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const link = card.querySelector('.btn');
      if (link) link.click();
    }
  });
});
