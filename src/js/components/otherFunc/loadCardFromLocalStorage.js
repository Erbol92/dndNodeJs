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
    return sortedCards;
  }
  return;
}
