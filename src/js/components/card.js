import { order } from "./otherFunc/getOrder";

export class Card {
  constructor() {
    this._cards = [];
  }

  markup() {
    return `
            <textarea class="rounded-2 m-1" placeholder="Enter a title for this card..."></textarea>
            <button disabled type="button" class="btn btn-sm btn-danger">Add card</button>
        `;
  }

  bindToDOM() {
    //чистим все Add another card
    document.querySelectorAll(".cards").forEach((card) => card.remove());
    //создаем Add another card
    const card = document.createElement("div");
    card.classList.add("cards");
    card.innerHTML = this.markup();
    return card;
  }

  buildTask(text) {
    const subTask = document.createElement("div");
    const closeSpan = this.createCloseSpan();
    subTask.setAttribute("class", "rounded-1 bg-white  text-truncate task");
    subTask.style.marginBottom = "5px";
    subTask.textContent = text;
    closeSpan.addEventListener("click", () => {
      this._cards = this._cards.filter((card) => card.id != subTask.id);
      localStorage.setItem("cards", JSON.stringify(this._cards));
      subTask.remove();
    });
    subTask.addEventListener("mouseenter", () => {
      subTask.appendChild(closeSpan);
    });
    subTask.addEventListener("mouseleave", () => {
      closeSpan.remove();
    });

    return subTask;
  }

  btnClick(target) {
    const textAddCard = document.querySelector("textarea");
    const text = textAddCard.value;
    const subTask = this.buildTask(text, target);
    const id = performance.now();
    subTask.id = id;
    const addCardBlock = textAddCard.closest(".cards");
    document
      .querySelector(`div[data-title="${target}"`)
      .querySelector(".tasks")
      .appendChild(subTask);
    this._cards.push({
      id,
      text,
      target,
      order: order(subTask),
    });
    localStorage.setItem("cards", JSON.stringify(this._cards));
    addCardBlock.remove();
  }

  createCloseSpan() {
    const closeSpan = document.createElement("span");
    closeSpan.innerText = "⨷";
    closeSpan.classList.add("close");
    return closeSpan;
  }
}
