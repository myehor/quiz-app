const indexMain = document.querySelector('[data-js="main"]');

indexMain.addEventListener('click', (event) => {
  if (event.target.classList.contains('card__bookmark-img')) {
    if (event.target.getAttribute('src') === './assets/icons/bookmark.png') {
      event.target.src = './assets/icons/bookmark-black.png';
    } else {
      event.target.src = './assets/icons/bookmark.png';
    }
  }

  if (event.target.classList.contains('card__button')) {
    const currentCard = event.target.closest('.card');
    const currentCardAnswer = currentCard.querySelector('.card__answer');
    const currentCardButton = currentCard.querySelector('.card__button');

    currentCardAnswer.toggleAttribute('hidden');

    if (currentCardAnswer.hasAttribute('hidden')) {
      currentCardButton.textContent = 'Show Answer';
    } else {
      currentCardButton.textContent = 'Hide Answer';
    }
  }
});
