import { Card } from "./card";

const card = new Card();
window.card = card;
export function onClickAddCard(e) {
  const parentEl = e.target.parentElement;
  parentEl.insertBefore(
    card.bindToDOM(parentEl.getAttribute("data-title")),
    e.target,
  );

  const textAddCard = parentEl.querySelector("textarea");
  const button = parentEl.querySelector("button");

  textAddCard.addEventListener("input", () => {
    const isValid = textAddCard.value !== "";
    button.disabled = !isValid;
  });

  button.addEventListener("click", () => card.btnClick(parentEl.dataset.title));
}
