import { taskObj } from "./task";
import { order } from "./otherFunc/getOrder";

// const task = new Task();

export class AddCard {
  markup() {
    return `
            <textarea class="rounded-2 m-1" placeholder="Enter a title for this card..."></textarea>
            <button disabled type="button" class="btn btn-sm btn-danger">Add card</button>
        `;
  }

  bindToDOM(target) {
    //чистим все Add another card
    document.querySelectorAll(".cards").forEach((card) => card.remove());
    //создаем Add another card
    const card = document.createElement("div");
    card.classList.add("cards");
    card.innerHTML = this.markup();
    target.appendChild(card);
    const btn = card.querySelector("button");
    const txtArea = card.querySelector("textarea");
    txtArea.addEventListener("input", () => {
      txtArea.value ? (btn.disabled = false) : (btn.disabled = true);
    });

    btn.addEventListener("click", (e) => this.btnClick(e, txtArea.value));
  }

  btnClick(e, text) {
    const taskBlock = e.target.closest(".task-block");
    const createdTask = taskObj.buildTask(text);
    createdTask.id = taskObj._idCounter;
    taskBlock.querySelector(".tasks").appendChild(createdTask);
    taskObj._tasks.push({
      id: createdTask.id,
      order: order(createdTask),
      title: taskBlock.dataset.title,
      text: text,
    });

    taskObj._idCounter++;
    localStorage.setItem("cards", JSON.stringify(taskObj._tasks));
    localStorage.setItem("idCounter", JSON.stringify(taskObj._idCounter));
    e.target.parentElement.remove();
  }
}
