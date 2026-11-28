const STORAGE_KEY = 'todo-tasks';
const PRIORITIES = ['low', 'medium', 'high'];

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    return false;
  }
}

/* Older saved tasks may be missing priority or due, so every task is filled in on the way out. */
function normaliseTask(raw) {
  if (raw === null || typeof raw !== 'object') return null;
  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  const id = Number(raw.id);
  if (text === '' || !Number.isFinite(id)) return null;

  return {
    id,
    text,
    done: Boolean(raw.done),
    priority: PRIORITIES.includes(raw.priority) ? raw.priority : 'medium',
    due: typeof raw.due === 'string' ? raw.due : '',
  };
}

/* Returns an array of tasks, or null when nothing usable has been saved yet. */
export function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return null;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return null;
    return parsed.map(normaliseTask).filter((task) => task !== null);
  } catch (error) {
    return null;
  }
}
