const form = document.querySelector('[data-js="form"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = form.querySelector('[id="form__question"]').value;
  const answer = form.querySelector('[id="form__answer"]').value;
  const continent = form.querySelector('[data-js="form__select"]').value;
  const country = form.querySelector('[id="form__country"]').value;
  const difficulty = form.querySelector('[name="difficulty"]:checked').value;

  const card = document.createElement("article");
  card.classList.add("card");
  card.style.backgroundColor = 'darkslategray';

  const cardBookmarkButton = document.createElement("button");
  cardBookmarkButton.classList.add("card__bookmark");
  cardBookmarkButton.setAttribute("type", "button");

  const cardBookmarkImage = document.createElement("img");
  cardBookmarkImage.classList.add("card__bookmark-img");
  cardBookmarkImage.setAttribute("src", "./assets/icons/bookmark.png");
  cardBookmarkImage.setAttribute("alt", "Bookmark");

  const cardHeader = document.createElement("div");
  cardHeader.classList.add("card__header");

  const cardQuestion = document.createElement("h2");
  cardQuestion.classList.add("card__text");
  cardQuestion.textContent = question;

  const cardAnswer = document.createElement("p");
  cardAnswer.classList.add("card__answer");
  cardAnswer.hidden = true;
  cardAnswer.textContent = answer;

  const cardFooter = document.createElement("div");
  cardFooter.classList.add("card__footer");

  const cardAnswerButton = document.createElement("button");
  cardAnswerButton.classList.add("card__button");
  cardAnswerButton.setAttribute("type", "button");
  cardAnswerButton.setAttribute("data-js", "answer-button");
  cardAnswerButton.textContent = "Show Answer";

  const cardTags = document.createElement("div");
  cardTags.classList.add("card__tags");

  const cardTagContinent = document.createElement("span");
  cardTagContinent.classList.add("card__tag");
  cardTagContinent.textContent = continent;

  const cardTagCountry = document.createElement("span");
  cardTagCountry.classList.add("card__tag");
  cardTagCountry.textContent = country;

  const cardTagDifficulty = document.createElement("span");
  cardTagDifficulty.classList.add("card__tag");
  cardTagDifficulty.textContent = difficulty;

  card.append(cardBookmarkButton, cardHeader, cardFooter);
  cardBookmarkButton.append(cardBookmarkImage);
  cardHeader.append(cardQuestion, cardAnswer);
  cardFooter.append(cardAnswerButton, cardTags);
  cardTags.append(cardTagContinent, cardTagCountry, cardTagDifficulty);

  form.after(card);
});

function countRestCharacters(event) {
  const maxInputLength = 150;

  return maxInputLength - event.target.value.length;
}

form.addEventListener('input', (event) => {
  if (event.target.matches('textarea')) {
    const restCharacters = countRestCharacters(event);
    const formCounter = event.target.closest('.form__element').querySelector('.form__counter');
    formCounter.textContent = `${restCharacters}/150 characters left`;
  }
});
