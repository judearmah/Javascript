import { PLACEHOLDER_USERNAME } from './config.js';

const REQUEST_TIMEOUT_MS = 8000;

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function fetchJSON(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) {
      throw new ApiError(`Request failed with status ${response.status}.`, response.status);
    }
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError') throw new ApiError('The request took too long.');
    if (error instanceof SyntaxError) throw new ApiError('The data was not valid JSON.');
    throw new ApiError('Could not reach the server. Check your internet connection.');
  } finally {
    clearTimeout(timer);
  }
}

function isValidProject(project) {
  return (
    project !== null &&
    typeof project === 'object' &&
    typeof project.title === 'string' &&
    typeof project.description === 'string' &&
    typeof project.category === 'string'
  );
}

export async function fetchProjects() {
  const data = await fetchJSON('data/projects.json');
  if (!Array.isArray(data)) {
    throw new ApiError('The projects file should contain a list.');
  }
  return data.filter(isValidProject);
}

function toRepo(raw) {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    url: raw.html_url,
    language: raw.language,
    stars: raw.stargazers_count,
    pushedAt: raw.pushed_at,
  };
}

function describeRepoError(error) {
  if (error.status === 404) return 'GitHub user not found. Check the username in js/config.js.';
  if (error.status === 403 || error.status === 429) {
    return 'GitHub is limiting requests right now. Please try again in a little while.';
  }
  return error.message;
}

export async function fetchRepos(username, count) {
  if (!username || username === PLACEHOLDER_USERNAME) {
    throw new ApiError('Add your GitHub username in js/config.js to show your repositories.');
  }

  const url =
    `https://api.github.com/users/${encodeURIComponent(username)}/repos` +
    `?sort=pushed&direction=desc&per_page=${count}`;

  try {
    const data = await fetchJSON(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!Array.isArray(data)) throw new ApiError('GitHub sent back something unexpected.');
    return data.slice(0, count).map(toRepo);
  } catch (error) {
    throw new ApiError(describeRepoError(error), error.status);
  }
}
