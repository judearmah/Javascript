import { fetchProjects, fetchRepos } from './api.js';
import { GITHUB_USERNAME, REPO_COUNT } from './config.js';
import {
  renderFilters,
  renderProjects,
  renderProjectStatus,
  renderRepos,
  showState,
} from './render.js';
import { getSavedFilter, saveFilter } from './storage.js';
import { initUI } from './ui.js';

/* ---------- Projects ---------- */
let projects = [];
let activeFilter = 'all';

function getCategories(list) {
  return [...new Set(list.map((project) => project.category))];
}

function getVisibleProjects() {
  if (activeFilter === 'all') return projects;
  return projects.filter((project) => project.category === activeFilter);
}

function showProjects() {
  const visible = getVisibleProjects();
  renderFilters(
    document.getElementById('project-filters'),
    getCategories(projects),
    activeFilter,
    handleFilterSelect
  );
  renderProjects(document.getElementById('project-list'), visible);
  renderProjectStatus(document.getElementById('project-status'), visible.length, projects.length);
}

function handleFilterSelect(category) {
  activeFilter = category;
  saveFilter(category);
  showProjects();
}

function pickStartingFilter(categories) {
  const saved = getSavedFilter();
  return saved && categories.includes(saved) ? saved : 'all';
}

async function loadProjects() {
  const feedback = document.getElementById('project-feedback');
  const list = document.getElementById('project-list');

  showState(feedback, list, 'loading', 'Loading projects\u2026');
  try {
    projects = await fetchProjects();
    if (projects.length === 0) {
      showState(feedback, list, 'empty', 'No projects to show yet. Check back soon.');
      return;
    }
    activeFilter = pickStartingFilter(getCategories(projects));
    showState(feedback, list, 'ready');
    showProjects();
  } catch (error) {
    showState(feedback, list, 'error', `Could not load projects. ${error.message}`, loadProjects);
  }
}

/* ---------- GitHub repositories ---------- */
async function loadRepos() {
  const feedback = document.getElementById('repo-feedback');
  const list = document.getElementById('repo-list');

  showState(feedback, list, 'loading', 'Loading repositories\u2026');
  try {
    const repos = await fetchRepos(GITHUB_USERNAME, REPO_COUNT);
    if (repos.length === 0) {
      showState(feedback, list, 'empty', 'No public repositories to show yet.');
      return;
    }
    showState(feedback, list, 'ready');
    renderRepos(list, repos);
  } catch (error) {
    showState(feedback, list, 'error', error.message, loadRepos);
  }
}

/* ---------- Start ---------- */
function init() {
  initUI();
  if (document.getElementById('project-list')) loadProjects();
  if (document.getElementById('repo-list')) loadRepos();
}

init();
