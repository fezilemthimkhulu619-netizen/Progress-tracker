'use strict';

const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
const progressFill = document.querySelector('.progress-fill');
const progressText = document.querySelector('.progress-text');

function updateProgressBar() {
  const allTasks = listContainer.querySelectorAll('li');
  const checkedTasks = listContainer.querySelectorAll(
    'input[type="checkbox"]:checked',
  );
  const totalTasks = allTasks.length;

  if (totalTasks === 0) {
    progressFill.style.width = '0%';
    progressText.textContent = '0% completed';
    return;
  }

  const progress = (checkedTasks.length / totalTasks) * 100;
  progressFill.style.width = progress + '%';
  progressText.textContent = Math.round(progress) + '% completed';
}

function addTask() {
  const task = inputBox.value.trim();
  if (!task) {
    alert('please write down a task');
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `
    <label>
      <input type="checkbox">
      <span>${task}</span>
    </label>
    <span class="edit-btn">Edit</span>
    <span class="delete-btn">Delete</span>
  `;

  listContainer.appendChild(li);
  inputBox.value = '';

  const checkbox = li.querySelector('input');
  const editBtn = li.querySelector('.edit-btn');
  const taskSpan = li.querySelector('label span');
  const deleteBtn = li.querySelector('.delete-btn');

  checkbox.addEventListener('change', updateProgressBar);

  editBtn.addEventListener('click', function () {
    const update = prompt('Edit task:', taskSpan.textContent);
    if (update !== null && update.trim() !== '') {
      taskSpan.textContent = update.trim();
    }
  });

  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateProgressBar();
  });

  updateProgressBar();
}
