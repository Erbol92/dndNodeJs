export function loadCards() {
  const storedCards = localStorage.getItem("cards");
  if (storedCards) {
    // Преобразуем строку JSON в массив объектов
    const cardsArray = JSON.parse(storedCards);
    const sortedCards = cardsArray.sort((a, b) => {
      if (a.target < b.target) return -1;
      if (a.target > b.target) return 1;
      return a.order - b.order; // Сравниваем по order
    });
    sortedCards.forEach((task) => {
      const subTask = window.card.buildTask(task.text);
      //
      subTask.id = task.id;
      document
        .querySelector(`div[data-title=${task.target}]`)
        .querySelector(".tasks")
        .appendChild(subTask);
      window.card._cards = cardsArray;
    });
  }
}
