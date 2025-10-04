import { onClickAddCard } from "./components/addCard.js";
import { order } from "./components/otherFunc/getOrder.js";
import { loadCards } from "./components/otherFunc/loadCardFromLocalStorage.js";

loadCards();
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".add-card").forEach((card) => {
    card.addEventListener("click", (event) => onClickAddCard(event));
  });

  const columns = document.querySelectorAll("div.task-block");
  let actualEl;
  let lieEl;
  let offsetX, offsetY;
  let positionOnactualEl;

  columns.forEach((column) => {
    column.addEventListener("mousedown", (e) => {
      if (e.target.classList.contains("task")) {
        e.preventDefault();
        actualEl = e.target;
        const rect = actualEl.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        actualEl.style.width = rect.width + "px";
        actualEl.style.height = rect.height + "px";
        lieEl = actualEl.cloneNode(true);
        lieEl.classList.add("lie");
        lieEl.innerHTML = "";
        actualEl.classList.add("draggable");
        e.target.insertAdjacentElement("beforebegin", lieEl);
        document.documentElement.addEventListener("mouseup", onMouseUp);
        document.documentElement.addEventListener("mousemove", onMouseMove);
      }
    });

    const onMouseUp = (e) => {
      let target = e.target.closest(".task-block");
      actualEl.style.pointerEvents = "auto";
      document.documentElement.style.cursor = "auto";
      actualEl.style.left = "";
      actualEl.style.top = "";
      actualEl.classList.remove("draggable");

      if (target !== null) {
        if (e.target.classList.contains("task")) {
          positionOnactualEl
            ? e.target.insertAdjacentElement("beforebegin", actualEl)
            : e.target.insertAdjacentElement("afterend", actualEl);
        } else {
          target
            .querySelector(".tasks")
            .insertAdjacentElement("beforeEnd", actualEl);
        }
        lieEl.remove();

        window.card._cards.forEach((card) => {
          if (card.id == actualEl.id) {
            card.target = target.dataset.title;
            if (card.target == target.dataset.title) {
              card.order = order(document.getElementById(card.id));
            }
          }
        });
      }
      localStorage.setItem("cards", JSON.stringify(window.card._cards));
      actualEl = undefined;
      document.documentElement.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mousemove", onMouseMove);
      document.querySelectorAll(".task").forEach((task) => {
        task.style.margin = "";
        task.style.marginBottom = "2px";
      });
    };
    const onMouseMove = (e) => {
      if (actualEl) {
        actualEl.style.left = `${e.clientX - offsetX}px`;
        actualEl.style.top = `${e.clientY - offsetY}px`;
        actualEl.style.pointerEvents = "none";
        document.documentElement.style.cursor = "grabbing";
        const target = e.target.closest(".task");
        const targetTasks = e.target.closest(".task-block");
        if (target !== null) {
          // Получаем положение текущего элемента
          const targetRect = target.getBoundingClientRect();
          const mouseY = e.clientY;
          const middleY = targetRect.top + targetRect.height / 2;
          if (mouseY < middleY) {
            positionOnactualEl = true;
          } else {
            positionOnactualEl = false;
          }
          positionOnactualEl
            ? target.insertAdjacentElement("beforebegin", lieEl)
            : target.insertAdjacentElement("afterend", lieEl);
        } else if (targetTasks !== null) {
          targetTasks.querySelector(".tasks").appendChild(lieEl);
        }
      }
    };
  });
});
