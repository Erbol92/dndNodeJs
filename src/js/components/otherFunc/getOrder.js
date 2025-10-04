export function order(currentTask) {
  let previousElement = currentTask.previousElementSibling;
  let count = 0;
  while (previousElement) {
    if (previousElement.classList.contains("task")) {
      count++;
    }
    previousElement = previousElement.previousElementSibling;
  }
  return count;
}
