const REQUEST_TIMEOUT_MS = 8000;
const STARTER_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

export async function getJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`The server answered with status ${response.status}.`);
    }
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The request took too long.');
    if (error instanceof SyntaxError) throw new Error('The server sent back unreadable data.');
    if (error instanceof TypeError) throw new Error('Could not reach the server.');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

/* JSONPlaceholder gives { id, title, completed }; the app uses { id, text, done }. */
export async function fetchStarterTasks() {
  const data = await getJson(STARTER_URL);
  if (!Array.isArray(data)) throw new Error('The server sent back something unexpected.');

  return data.map((item) => ({
    id: item.id,
    text: String(item.title),
    done: Boolean(item.completed),
  }));
}
