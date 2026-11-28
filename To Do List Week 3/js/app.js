'use strict';

/* ---------- 1. Data ---------- */
let tasks = [
  { id: 1, text: 'Finish the HTML portfolio assignment', done: false, priority: 'high', due: '' },
  { id: 2, text: 'Read the Level 400 auditing notes', done: false, priority: 'medium', due: '' },
  { id: 3, text: 'Validate every page with the W3C validator', done: false, priority: 'medium', due: '' },
  { id: 4, text: 'Practise a chess puzzle', done: false, priority: 'low', due: '' },
  { id: 5, text: "Plan this week's workouts", done: false, priority: 'low', due: '' },
  { id: 6, text: 'Set up the todo-list folder', done: true, priority: 'low', due: '' },
  { id: 7, text: 'Build the page structure', done: true, priority: 'low', due: '' },
];
let nextId = tasks.length + 1;
let currentFilter = 'all';

const DONE_CLASSES = ['text-slate-400', 'line-through'];
const PRIORITY_CLASSES = {
  high: 'bg-indigo-600 text-white',
  medium: 'bg-indigo-100 text-indigo-800',
  low: 'bg-slate-100 text-slate-600',
};

function addTask(text, priority, due) {
  const newTask = { id: nextId, text, done: false, priority, due };
  nextId += 1;
  tasks = [...tasks, newTask];
}

function toggleTask(id) {
  tasks = tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
}

function getVisibleTasks() {
  if (currentFilter === 'active') return tasks.filter((task) => !task.done);
  if (currentFilter === 'completed') return tasks.filter((task) => task.done);
  return tasks;
}

function countRemaining() {
  return tasks.filter((task) => !task.done).length;
}

/* ---------- 2. Page ---------- */
const form = document.getElementById('task-form');
const taskInput = document.getElementById('task-text');
const dateInput = document.getElementById('task-date');
const priorityInput = document.getElementById('task-priority');
const list = document.getElementById('task-list');
const counter = document.getElementById('task-counter');
const filterButtons = document.querySelectorAll('[data-filter]');

function createTaskItem(task) {
  const item = document.createElement('li');
  item.className =
    'flex items-center gap-3 rounded-md border border-slate-200 px-3 py-2 hover:bg-indigo-50';
  item.dataset.id = String(task.id);

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = `task-${task.id}`;
  checkbox.checked = task.done;
  checkbox.className =
    'h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500';

  const label = document.createElement('label');
  label.htmlFor = checkbox.id;
  label.textContent = task.text;
  label.className = 'flex-1 cursor-pointer break-words';
  if (task.done) label.classList.add(...DONE_CLASSES);

  const badge = document.createElement('span');
  badge.textContent = task.due ? `${task.priority} · ${task.due}` : task.priority;
  badge.className = `shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_CLASSES[task.priority]}`;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.dataset.action = 'delete';
  deleteButton.textContent = '\u2715';
  deleteButton.setAttribute('aria-label', `Delete task: ${task.text}`);
  deleteButton.className =
    'shrink-0 rounded px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500';

  item.append(checkbox, label, badge, deleteButton);
  return item;
}

function createEmptyMessage() {
  const item = document.createElement('li');
  item.className = 'px-3 py-2 text-sm text-slate-500';
  item.textContent = 'No tasks to show.';
  return item;
}

function updateCounter() {
  const remaining = countRemaining();
  counter.textContent = `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`;
}

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === currentFilter));
  });
}

function renderTasks() {
  const visible = getVisibleTasks();
  const items = visible.length > 0 ? visible.map(createTaskItem) : [createEmptyMessage()];
  list.replaceChildren(...items);
  updateCounter();
  updateFilterButtons();
}

/* ---------- 3. Events ---------- */
function handleSubmit(event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === '') return;

  addTask(text, priorityInput.value, dateInput.value);
  renderTasks();
  form.reset();
  taskInput.focus();
}

function handleListClick(event) {
  const item = event.target.closest('li[data-id]');
  if (!item) return;
  const id = Number(item.dataset.id);

  if (event.target.closest('[data-action="delete"]')) {
    deleteTask(id);
    renderTasks();
    taskInput.focus();
  } else if (event.target.matches('input[type="checkbox"]')) {
    toggleTask(id);
    renderTasks();
    const checkbox = document.getElementById(`task-${id}`);
    if (checkbox) checkbox.focus();
  }
}

function handleFilterClick(event) {
  currentFilter = event.currentTarget.dataset.filter;
  renderTasks();
}

form.addEventListener('submit', handleSubmit);
list.addEventListener('click', handleListClick);
filterButtons.forEach((button) => button.addEventListener('click', handleFilterClick));

renderTasks();
