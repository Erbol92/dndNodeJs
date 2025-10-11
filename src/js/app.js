import { loadCards } from "./components/otherFunc/loadCardFromLocalStorage.js";
import { AddCard } from "./components/card.js";
import { taskObj } from "./components/task.js";

document.addEventListener("DOMContentLoaded", () => {
  const memoryTasks = loadCards();
  if (memoryTasks) {
    taskObj._tasks = memoryTasks;
    taskObj._tasks.forEach((subTask) => {
      const createdTask = taskObj.buildTask(subTask.text);
      createdTask.id = subTask.id;
      document
        .querySelector(`[data-title="${subTask.title}"] .tasks`)
        .appendChild(createdTask);
    });
    taskObj._idCounter = localStorage.getItem("idCounter");
  }
  const addCard = new AddCard();
  document.querySelectorAll(".add-card").forEach((btn) => {
    btn.addEventListener("click", (event) =>
      addCard.bindToDOM(event.target.parentElement),
    );
  });
});
