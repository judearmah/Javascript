/* Data in, page out: one render function per section. */

const CARD_CLASSES =
  'flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-indigo-400';
const FILTER_BUTTON_CLASSES =
  'rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 hover:border-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 aria-pressed:border-indigo-600 aria-pressed:bg-indigo-600 aria-pressed:text-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-400 dark:aria-pressed:border-indigo-500 dark:aria-pressed:bg-indigo-500 dark:aria-pressed:text-white';
const LINK_CLASSES =
  'rounded font-medium text-indigo-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300';

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

export function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ---------- Loading / error / empty states ---------- */
const STATE_CLASSES = {
  loading:
    'animate-pulse rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500 dark:border-slate-600 dark:text-slate-400',
  empty:
    'rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500 dark:border-slate-600 dark:text-slate-400',
  error:
    'rounded-xl border border-red-200 bg-red-50 p-6 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200',
};

export function showState(feedback, list, state, message, onRetry) {
  list.setAttribute('aria-busy', String(state === 'loading'));
  feedback.setAttribute('role', state === 'error' ? 'alert' : 'status');

  if (state === 'ready') {
    feedback.replaceChildren();
    return;
  }

  list.replaceChildren();
  const box = createElement('div', STATE_CLASSES[state]);
  box.append(createElement('p', '', message));

  if (state === 'error' && onRetry) {
    const retry = createElement(
      'button',
      'mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
      'Try again'
    );
    retry.type = 'button';
    retry.addEventListener('click', onRetry);
    box.append(retry);
  }

  feedback.replaceChildren(box);
}

/* ---------- Projects ---------- */
export function renderFilters(container, categories, activeCategory, onSelect) {
  const buttons = ['all', ...categories].map((category) => {
    const button = createElement(
      'button',
      FILTER_BUTTON_CLASSES,
      category === 'all' ? 'All' : capitalize(category)
    );
    button.type = 'button';
    button.dataset.filter = category;
    button.setAttribute('aria-pressed', String(category === activeCategory));
    button.addEventListener('click', () => onSelect(category));
    return button;
  });
  container.replaceChildren(...buttons);
}

function createProjectCard(project) {
  const item = createElement('li');
  item.dataset.category = project.category;

  const card = createElement('article', CARD_CLASSES);
  card.append(
    createElement('h3', 'text-lg font-semibold text-indigo-700 dark:text-indigo-300', project.title),
    createElement('p', 'mt-2 text-slate-600 dark:text-slate-300', project.description)
  );

  if (Array.isArray(project.tech) && project.tech.length > 0) {
    const tech = createElement('ul', 'mt-4 flex flex-wrap gap-2');
    project.tech.forEach((name) => {
      tech.append(
        createElement(
          'li',
          'rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200',
          name
        )
      );
    });
    card.append(tech);
  }

  const footer = createElement('div', 'mt-auto flex items-center justify-between gap-3 pt-4');
  footer.append(
    createElement(
      'p',
      'text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400',
      capitalize(project.category)
    )
  );
  if (typeof project.url === 'string' && project.url !== '') {
    const link = createElement('a', LINK_CLASSES, 'View project');
    link.href = project.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    footer.append(link);
  }
  card.append(footer);

  item.append(card);
  return item;
}

export function renderProjects(list, projects) {
  list.replaceChildren(...projects.map(createProjectCard));
}

export function renderProjectStatus(statusElement, shown, total) {
  statusElement.textContent = `Showing ${shown} of ${total} projects`;
}

/* ---------- GitHub repositories ---------- */
function createRepoCard(repo) {
  const item = createElement('li');
  const card = createElement('article', CARD_CLASSES);

  const heading = createElement('h3', 'text-lg font-semibold break-words');
  const link = createElement('a', LINK_CLASSES, repo.name);
  link.href = repo.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  heading.append(link);

  const description = repo.description || 'No description yet.';
  const meta = [];
  if (repo.language) meta.push(repo.language);
  meta.push(`\u2605 ${repo.stars}`);
  const updated = formatDate(repo.pushedAt);
  if (updated) meta.push(`Updated ${updated}`);

  card.append(
    heading,
    createElement('p', 'mt-2 text-slate-600 dark:text-slate-300', description),
    createElement('p', 'mt-auto pt-4 text-sm text-slate-500 dark:text-slate-400', meta.join(' \u00b7 '))
  );
  item.append(card);
  return item;
}

export function renderRepos(list, repos) {
  list.replaceChildren(...repos.map(createRepoCard));
}
