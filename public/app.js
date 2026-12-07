const form = document.getElementById('add');
const list = document.getElementById('list');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const item = document.createElement('li');
  item.textContent = form.task.value;
  if (form.due.value) {
    const due = document.createElement('time');
    due.dateTime = form.due.value;
    due.textContent = ` (due ${form.due.value})`;
    item.append(due);
  }
  item.addEventListener('click', () => item.classList.toggle('done'));
  list.append(item);
  form.reset();
});
