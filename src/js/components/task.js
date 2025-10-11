import { order } from "./otherFunc/getOrder";

class Task {
  constructor() {
    this._tasks = [];
    this._idCounter = 0;
    this._active = false;
    this._activeEl = null;
    this._positionOnEl = null;
    this._lie = null;
  }

  buildTask(text) {
    const task = document.createElement("div");
    const closeSpan = this.createCloseSpan();
    const textDiv = document.createElement("div");
    task.setAttribute("class", "rounded-1 bg-white text-truncate task");

    textDiv.textContent = text;
    textDiv.classList.add("task-text");
    task.appendChild(textDiv);

    task.addEventListener("mouseenter", () => {
      task.insertAdjacentElement("afterbegin", closeSpan);
    });

    task.addEventListener("mouseleave", () => {
      closeSpan.remove();
    });

    task.addEventListener("mousedown", (e) => {
      if (e.target == closeSpan) return;
      e.preventDefault();
      this._active = true;
      const { width, height, left, top } = task.getBoundingClientRect();
      const offsetX = e.clientX - left;
      const offsetY = e.clientY - top;
      task.style.width = width + "px";
      task.style.height = height + "px";
      this._activeEl = task;
      //создаем псевдо таску и ставим на старое место
      this._lie = task.cloneNode();
      this._lie.classList.add("lie");
      this._lie.id = "";
      this._lie.innerHTML = "";
      task.insertAdjacentElement("afterend", this._lie);

      task.classList.add("draggable");
      document.documentElement.style.cursor = "grabbing";

      const onMouseMove = (e) => {
        // задаем позицию перетаскиваемого элемента
        task.style.left = `${e.clientX - offsetX}px`;
        task.style.top = `${e.clientY - offsetY}px`;
        if (this._active) {
          let prevTask;
          let nextTask;
          let tasksBlock;
          // если таргет таска определяем положение курсора выше или ниже ее середины
          if (e.target.closest(".task")) {
            tasksBlock = e.target.closest(".tasks");
            const taskRect = this._lie.getBoundingClientRect();
            const mouseY = e.clientY;
            const middleY = taskRect.top + taskRect.height / 2;

            this._positionOnEl = mouseY <= middleY;

            const target = e.target.closest(".task");
            //если всего одна задача то след и пред эл он и есть
            if (tasksBlock.childElementCount == 1) {
              prevTask = target;
              nextTask = target;
            } else {
              prevTask = target.previousElementSibling;
              nextTask = target.nextElementSibling;
            }
            // если курсор выше и есть предыдущий таск вставляем после него либо в в начало
            if (this._positionOnEl)
              prevTask
                ? prevTask.insertAdjacentElement("afterend", this._lie)
                : tasksBlock.insertAdjacentElement("afterbegin", this._lie);
            else
              //  обратная проверка
              nextTask
                ? nextTask.insertAdjacentElement("beforebegin", this._lie)
                : tasksBlock.insertAdjacentElement("beforeend", this._lie);
          } else if (e.target.classList.contains("tasks")) {
            // если в таргете блок с тасками
            tasksBlock = e.target;
            if (tasksBlock.childElementCount == 0) {
              tasksBlock.appendChild(this._lie);
            }
          } else {
            // если курсор где то убираем псевдо таски
            document.querySelectorAll(".lie").forEach((lie) => lie.remove());
          }
        }
      };

      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        let newTitle,
          oldTitle,
          id = task.id;
        if (this._lie.closest(".task-block"))
          newTitle = this._lie.closest(".task-block").dataset.title;
        if (newTitle) oldTitle = task.closest(".task-block").dataset.title;
        // заменяем псевдоэлемент на таску и сбрасываем значения объекта
        this._lie.replaceWith(this._activeEl);
        this._lie = null;
        this._active = false;
        this._activeEl = null;
        this._positionOnEl = null;
        task.classList.remove("draggable");
        task.style.left = "";
        task.style.top = "";
        document.documentElement.style.cursor = "auto";
        //пересортировываем элементы из сторого и нового блока
        if (newTitle)
          this._tasks.forEach((element) => {
            if (element.title == oldTitle || element.title == newTitle) {
              element.order = order(document.getElementById(element.id));
              if (element.id == id) element.title = newTitle;
            }
          });
        localStorage.setItem("cards", JSON.stringify(this._tasks));
      };

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    });
    return task;
  }

  createCloseSpan() {
    const closeSpan = document.createElement("span");
    closeSpan.innerText = "⨷";
    closeSpan.classList.add("close");
    closeSpan.addEventListener("click", () => {
      const taskEl = closeSpan.parentElement;
      const titleTaskEl = this._tasks.filter((task) => task.id == taskEl.id);
      this._tasks.forEach((element) => {
        if (element.title == titleTaskEl)
          element.order = order(document.getElementById(element.id));
      });
      taskEl.remove();
      this._tasks = this._tasks.filter((task) => task.id !== taskEl.id);
      localStorage.setItem("cards", JSON.stringify(this._tasks));
    });
    return closeSpan;
  }
}

export const taskObj = new Task();
